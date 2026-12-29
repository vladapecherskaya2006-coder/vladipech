package com.koioracle.app;

/** The Google Play payment sheet. When it closes, a new purchase is confirmed at once. */
public class PaymentActivity extends com.google.androidbrowserhelper.playbilling.provider.PaymentActivity {
    @Override protected void onDestroy() {
        Acknowledger.run(getApplicationContext());
        super.onDestroy();
    }
}
