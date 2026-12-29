package com.koioracle.app;

import android.content.Context;

import androidx.annotation.NonNull;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryPurchasesParams;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Google Play gives the money back when a purchase is not acknowledged within three days.
 * The web page can no longer do that and the app has no server, so the app does it itself:
 * at every start and after every payment.
 */
final class Acknowledger {
    private Acknowledger() { }

    static void run(Context context) {
        final BillingClient client = BillingClient.newBuilder(context)
                .setListener((result, purchases) -> { })
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .build();
        client.startConnection(new BillingClientStateListener() {
            @Override public void onBillingSetupFinished(@NonNull BillingResult result) {
                if (!ok(result)) { client.endConnection(); return; }
                final List<Purchase> open = new ArrayList<>();
                final AtomicInteger lists = new AtomicInteger(2);
                for (String type : new String[] { BillingClient.ProductType.SUBS, BillingClient.ProductType.INAPP }) {
                    client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(type).build(), (r, found) -> {
                        synchronized (open) {
                            if (ok(r)) for (Purchase p : found) if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED && !p.isAcknowledged()) open.add(p);
                        }
                        if (lists.decrementAndGet() == 0) acknowledge(client, open);
                    });
                }
            }
            @Override public void onBillingServiceDisconnected() { }
        });
    }

    private static void acknowledge(BillingClient client, List<Purchase> open) {
        if (open.isEmpty()) { client.endConnection(); return; }
        final AtomicInteger left = new AtomicInteger(open.size());
        for (Purchase p : open)
            client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(),
                    r -> { if (left.decrementAndGet() == 0) client.endConnection(); });
    }

    private static boolean ok(BillingResult r) { return r.getResponseCode() == BillingClient.BillingResponseCode.OK; }
}
