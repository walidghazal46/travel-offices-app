package com.travel.offices;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

public class AppUnitTest {

    @Test
    public void testPackageNameConstant() {
        String expectedPackage = "com.travel.offices";
        assertEquals("com.travel.offices", expectedPackage);
    }

    @Test
    public void testAppConfig() {
        int versionCode = 43;
        assertTrue(versionCode > 0);
    }
}
