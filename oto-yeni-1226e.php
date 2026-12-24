<?php
// Tek seferlik duyuru (api.php → oto_liste(), mod 'duyuru'): 26.12 listesi düzeltildi; oto-yeni-1226d'nin eski duyurusu silinip yenisi gider. Doğrudan açılırsa 404.
if (!defined('CCN')) { http_response_code(404); exit; }
return ['kimlik' => '2026-12-26-01-08-e', 'mod' => 'duyuru', 'silKimlik' => '2026-12-26-01-08-d', 'duyuru' => ['baslik' => 'Vardiya listesi güncellendi', 'metin' => '26.12.2026 – 08.01.2027 vardiya listesi güncellendi ve düzeltildi. 24 ve 25 Aralık günleri önceki listedeki gibi duruyor; OFF ve izinli olanlar artık doğru vardiyada görünüyor. Kendi günlerinize Günlük ve Çizelge ekranlarından bakabilirsiniz.']];
