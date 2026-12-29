package com.koioracle.app;

import android.content.pm.ActivityInfo;
import android.os.Build;
import android.os.Bundle;

/** Opens Koi Oracle on the whole screen. */
public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        // a translucent window with a fixed orientation crashes on Android 8.0
        setRequestedOrientation(Build.VERSION.SDK_INT > Build.VERSION_CODES.O ? ActivityInfo.SCREEN_ORIENTATION_PORTRAIT : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        Acknowledger.run(getApplicationContext());
    }
}
