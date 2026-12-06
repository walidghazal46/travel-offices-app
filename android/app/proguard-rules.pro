# ============================================================
# ProGuard / R8 rules for com.travel.offices
# Safe rules for Capacitor, WebView, Firebase & AdMob
# ============================================================

# Preserve line numbers and annotations in crash stack traces
-keepattributes SourceFile,LineNumberTable,Signature,InnerClasses,EnclosingMethod,Exceptions,*Annotation*
-renamesourcefileattribute SourceFile

# ── Capacitor Core & Bridge ───────────────────────────────────
-keep class com.getcapacitor.** { *; }
-keep interface com.getcapacitor.** { *; }
-keep class * extends com.getcapacitor.BridgeActivity { *; }
-keep class * extends com.getcapacitor.Plugin { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * extends com.getcapacitor.Plugin {
    @com.getcapacitor.PluginMethod public *;
}

# ── Custom Native Plugins ─────────────────────────────────────
-keep class com.travel.offices.** { *; }

# ── Capacitor Community & Official Plugins ───────────────────
-keep class com.capacitorjs.plugins.** { *; }
-keep class com.getcapacitor.community.** { *; }
-keep class io.capawesome.capacitorjs.plugins.** { *; }
-keep class org.apache.cordova.** { *; }

# ── WebView / JavaScript interface ───────────────────────────
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class * extends android.webkit.WebViewClient { *; }
-keepclassmembers class * extends android.webkit.WebChromeClient { *; }

# ── Google Play Services / AdMob / Firebase ───────────────────
-keep class com.google.android.gms.ads.** { *; }
-keep class com.google.firebase.** { *; }

# ── Suppress missing class warnings ───────────────────────────
-dontwarn com.google.firebase.**
-dontwarn com.google.android.gms.**
-dontwarn kotlinx.coroutines.**
-dontwarn okhttp3.**
-dontwarn okio.**
-dontwarn sun.misc.**
-dontwarn java.lang.invoke.**
-dontwarn com.facebook.**
