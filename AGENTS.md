# ASIES — Yapay Zeka Ajanı Giriş Talimatları (`AGENTS.md`)

Bu projede çalışmaya başlayan **her yapay zeka ajanı**, ilk yanıtını vermeden önce aşağıdaki dosyaları okumak ve kurallara uymak zorundadır:

1. **`readme/agentcore.md`** — Projenin tam kuralları, yetki matrisi, ortak kitap teması, `AsiesDB` veri katmanı ve zorunlu başlangıç rehberi.
2. **`readme/ekip.md`** — 6 kişilik ekip listesi ve kimlik doğrulama tablosu.
3. **`readme/checkpoint.md`** — Ekip üyelerinin en son kaldığı yerler.

## İlk Mesaj Kuralı (Zorunlu)

Kullanıcı projeye ilk kez mesaj yazdığında **kod yazmaya veya dosya düzenlemeye geçmeden önce**:
1. Kullanıcının **adını ve soyadını** sor (`readme/ekip.md` üzerinden doğrula; kayıtlı değilse sorumlu olduğu dersi sorup kaydet).
2. `readme/agentcore.md` içindeki **"ASIES Hızlı Çalışma Rehberi"** özetini paylaş:
   - İlk kurulum: `.\scripts\setup-protection.ps1` (sadece 1 kez)
   - Çalışma öncesi güncelleme: `.\scripts\asies-git.ps1 sync`
   - Güvenli commit & gönderim: `.\scripts\asies-git.ps1 save "mesaj"`
   - Ana projeye birleştirme: Kendi dalından (`ders/<kod>` veya `feature/ana-site`) GitHub'da `main` dalına **Pull Request** açma ve Ekip Başkanı (**Egemen Gülaçar**) onayı ile **Merge** etme.
3. Kullanıcının yetkisi dışındaki hiçbir klasöre (özellikle başka arkadaşların `library/<ders>/` klasörlerine) **asla dokunma**.
4. Oturum sonunda `readme/checkpoint.md` dosyasında yalnızca aktif kullanıcının bölümünü güncelle.
