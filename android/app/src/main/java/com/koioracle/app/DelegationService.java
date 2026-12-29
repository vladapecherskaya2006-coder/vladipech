package com.koioracle.app;

import com.google.androidbrowserhelper.playbilling.digitalgoods.DigitalGoodsRequestHandler;

/** Gives the page the prices and the purchases from Google Play. */
public class DelegationService extends com.google.androidbrowserhelper.trusted.DelegationService {
    @Override public void onCreate() {
        super.onCreate();
        registerExtraCommandHandler(new DigitalGoodsRequestHandler(getApplicationContext()));
    }
}
