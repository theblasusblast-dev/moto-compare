# Descarga las fotos de las motos a public/motos/<id>.jpg
# Las imagenes son de internet (sitios de fabricantes y portales de motos), uso academico.
$ErrorActionPreference = 'Continue'
$destino = Join-Path $PSScriptRoot '..\public\motos'
New-Item -ItemType Directory -Force -Path $destino | Out-Null

$imagenes = [ordered]@{
  'ktm-390-duke'         = 'https://i0.wp.com/autoexplored.com/wp-content/uploads/2023/08/2024-KTm-Duke-390-Side-View.png?w=839&ssl=1'
  'kawasaki-z650'        = 'https://cdpcdn.dx1app.com/products/USA/KA/2024/MC/SPORT/Z650/49/C_MATTE_DARK_GRAY_-_METALLIC_FLAT_SPARK_BLACK/2000000004.jpg'
  'bmw-g310gs'           = 'https://files.prokerala.com/bikes/images/photo/full/bmw-g-310-gs-1725/bmw-g-310-gs-front-side-view-polar-white.jpg'
  'suzuki-gixxer-sf250'  = 'https://media.zigcdn.com/media/model/2025/Jan/suzuki-gixxer-sf-250-right-side-view_600x400.png'
  'yamaha-mt03'          = 'https://cdpcdn.dx1app.com/products/USA/YA/2025/MC/SPORT/MT-03/50/ICE_STORM/2000000001.jpg'
  'ktm-390-adventure-x'  = 'https://cdpcdn.dx1app.com/products/USA/KT/2025/MC/DUALPURP/390_ADVENTURE_X/50/WHITE/2000000001.jpg'
  'honda-cb750-hornet'   = 'https://media.zigcdn.com/media/model/2025/May/honda-cb750-hornet-right-side-view_600x400.jpg'
  'honda-nx500'          = 'https://media.zigcdn.com/media/model/2025/Sep/honda-nx500-right-side-view_600x400.jpg'
  'cfmoto-250sr'         = 'https://cfmoto.qa/wp-content/uploads/2025/06/MY2023_250SR_Nebula-White_Right-scaled.jpg'
  'honda-super-cub-c125' = 'https://file.hstatic.net/200000712539/file/honda_super_cup_125_2025_new_grande.png'
  're-himalayan-450'     = 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/110431/himalayan-right-side-view-6.png?isig=0&q=80'
  're-hunter-350'        = 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/201293/hunter-350-right-side-view-13.png?isig=0&q=80'
  'yamaha-r3'            = 'https://cdpcdn.dx1app.com/products/USA/YA/2025/MC/SUPERSPORT/YZF-R3/50/LUNAR_WHITE_-_NEBULA_BLUE/2000000001.jpg'
  'kawasaki-ninja-500'   = 'https://imgcdn.zigwheels.my/large/gallery/exterior/61/2586/kawasaki-ninja-500-se-left-side-view-full-image-388364.jpg'
  'bajaj-pulsar-ns200'   = 'https://imgd.aeplcdn.com/1056x594/n/cw/ec/58025/pulsar-ns-left-side-view-4.png?isig=0&q=80'
  'yamaha-mt09'          = 'https://www.totalmotorcycle.com/wp-content/uploads/2024/12/2025-Yamaha-MT-09-SP3.jpg'
  'triumph-speed-400'    = 'https://media.triumphmotorcycles.co.uk/image/upload/f_auto/q_auto:eco/sitecoremedialibrary/media-library/images/motorcycles/my26%20colours/t%20series/speed-400-my26-pearl-metallic-white-rhs-1080.png'
  'honda-xre300'         = 'https://4em.com.co/wp-content/uploads/2023/05/GRIS-XRE300-ABS-DLX.png'
}

$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'
foreach ($id in $imagenes.Keys) {
  $archivo = Join-Path $destino "$id.jpg"
  try {
    Invoke-WebRequest -Uri $imagenes[$id] -OutFile $archivo -UserAgent $ua -UseBasicParsing -TimeoutSec 30
    Write-Output "OK    $id"
  } catch {
    Write-Output "FALLO $id -> $($_.Exception.Message)"
  }
}
