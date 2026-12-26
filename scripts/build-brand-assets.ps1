$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing.Common, System.Drawing.Primitives -TypeDefinition @'
using System;
using System.Drawing;
public static class BrandArtworkBounds {
    public static Rectangle Find(Bitmap image) {
        int left=image.Width, top=image.Height, right=-1, bottom=-1;
        for(int y=0; y<image.Height; y+=2) {
            for(int x=0; x<image.Width; x+=2) {
                Color c=image.GetPixel(x,y);
                if(c.A>0 && (c.R<220 || c.G<220 || c.B<220)) {
                    left=Math.Min(left,x); top=Math.Min(top,y);
                    right=Math.Max(right,x); bottom=Math.Max(bottom,y);
                }
            }
        }
        if(right<left) throw new InvalidOperationException("Brand artwork is blank");
        const int margin=32;
        left=Math.Max(0,left-margin); top=Math.Max(0,top-margin);
        right=Math.Min(image.Width-1,right+margin); bottom=Math.Min(image.Height-1,bottom+margin);
        return Rectangle.FromLTRB(left,top,right+1,bottom+1);
    }
}
'@
$root = Split-Path -Parent $PSScriptRoot
# Export the approved lockup without its presentation-only outer whitespace.
$brand = [System.Drawing.Bitmap]::new((Join-Path $root 'src/assets/trustoffices-brand-source.png'))
try {
    $crop = $brand.Clone([BrandArtworkBounds]::Find($brand), $brand.PixelFormat)
    try {
        $crop.Save((Join-Path $root 'src/assets/trustoffices-brand.png'), [System.Drawing.Imaging.ImageFormat]::Png)
        $crop.Save((Join-Path $root 'public/trustedoffices-logo.png'), [System.Drawing.Imaging.ImageFormat]::Png)
    } finally { $crop.Dispose() }
} finally { $brand.Dispose() }
$source = [System.Drawing.Image]::FromFile((Join-Path $root 'src/assets/trustoffices-icon-source.png'))
try {
    function Save-BrandIcon([string]$relativePath, [int]$size) {
        $path = Join-Path $root $relativePath
        [void][System.IO.Directory]::CreateDirectory((Split-Path -Parent $path))
        $bitmap = [System.Drawing.Bitmap]::new($size, $size)
        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
        try {
            $graphics.Clear([System.Drawing.Color]::White)
            $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $graphics.DrawImage($source, 0, 0, $size, $size)
            $bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
        } finally {
            $graphics.Dispose()
            $bitmap.Dispose()
        }
    }
    Save-BrandIcon 'public/trustoffices-icon.png' 192
    Save-BrandIcon 'public/trustoffices-icon-512.png' 512
    Save-BrandIcon 'android/app/src/main/res/drawable-nodpi/trustoffices_icon.png' 432
    $densities = @{ 'mdpi'=48; 'hdpi'=72; 'xhdpi'=96; 'xxhdpi'=144; 'xxxhdpi'=192 }
    foreach ($density in $densities.Keys) {
        Save-BrandIcon "android/app/src/main/res/mipmap-$density/trustoffices_launcher.png" $densities[$density]
    }
} finally {
    $source.Dispose()
}
Write-Output 'TrustedOffices launcher, splash and browser icon assets generated.'
