/**
 * ASIES — Ortak Veri Bankası Katmanı (AsiesDB)
 * Şu an tarayıcı içi localStorage kullanır; ileride Firebase veya Supabase'e
 * geçildiğinde yalnızca bu dosyadaki storageAdapter güncellenir ve tüm ders
 * siteleri ile not sayfaları değişmeden çalışmaya devam eder.
 */
(function (global) {
  'use strict';

  const PREFIX = 'asies_v1_';

  const SUBJECTS = [
    {
      key: 'tr',
      name: 'Türkçe',
      chapter: 'I. Bölüm',
      description: 'Okuma, anlama, dil bilgisi ve yazma etkinlikleri',
      sitePath: '../library/tr/index.html',
      notesPath: '../library/tr/trnotes.html'
    },
    {
      key: 'math',
      name: 'Matematik',
      chapter: 'II. Bölüm',
      description: 'Kesirler, açılar, cebirsel ifadeler ve problem çözme',
      sitePath: '../library/math/index.html',
      notesPath: '../library/math/mathnotes.html'
    },
    {
      key: 'fen',
      name: 'Fen Bilimleri',
      chapter: 'III. Bölüm',
      description: 'Güneş sistemi, vücudumuzdaki sistemler ve deneyler',
      sitePath: '../library/fen/index.html',
      notesPath: '../library/fen/fennotes.html'
    },
    {
      key: 'sosyal',
      name: 'Sosyal Bilgiler',
      chapter: 'IV. Bölüm',
      description: 'Tarih yolculuğu, coğrafya, kültür ve vatandaşlık',
      sitePath: '../library/sosyal/index.html',
      notesPath: '../library/sosyal/sosyalnotes.html'
    },
    {
      key: 'eng',
      name: 'İngilizce',
      chapter: 'V. Bölüm',
      description: 'Kelime hazinesi, günlük diyaloglar ve alıştırmalar',
      sitePath: '../library/eng/index.html',
      notesPath: '../library/eng/engnotes.html'
    }
  ];

  // Depolama Adaptörü (İleride bulut veritabanı buraya bağlanacak)
  const storageAdapter = {
    read(key, fallback) {
      try {
        const raw = global.localStorage.getItem(PREFIX + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (err) {
        return fallback;
      }
    },
    write(key, value) {
      try {
        global.localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    },
    remove(key) {
      try {
        global.localStorage.removeItem(PREFIX + key);
      } catch (err) {
        // yoksay
      }
    }
  };

  function isValidSubject(subjectKey) {
    return SUBJECTS.some(function (s) {
      return s.key === subjectKey;
    });
  }

  const AsiesDB = {
    subjects: SUBJECTS,

    student: {
      get() {
        return storageAdapter.read('student', null);
      },
      save(profile) {
        const data = {
          name: String(profile.name || '').trim(),
          grade: profile.grade || '6. Sınıf',
          school: String(profile.school || '').trim(),
          updatedAt: new Date().toISOString()
        };
        storageAdapter.write('student', data);
        return data;
      },
      clear() {
        storageAdapter.remove('student');
      }
    },

    notes: {
      list(subjectKey) {
        if (!isValidSubject(subjectKey)) return [];
        return storageAdapter.read('notes_' + subjectKey, []);
      },
      save(subjectKey, note) {
        if (!isValidSubject(subjectKey)) {
          throw new Error('Geçersiz ders anahtarı: ' + subjectKey);
        }
        const list = this.list(subjectKey);
        const now = new Date().toISOString();
        const item = Object.assign({}, note, {
          id: note.id || 'note_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          subject: subjectKey,
          updatedAt: now,
          createdAt: note.createdAt || now
        });

        const existingIndex = list.findIndex(function (n) {
          return n.id === item.id;
        });
        if (existingIndex >= 0) {
          list[existingIndex] = item;
        } else {
          list.unshift(item);
        }
        storageAdapter.write('notes_' + subjectKey, list);
        return item;
      },
      remove(subjectKey, noteId) {
        if (!isValidSubject(subjectKey)) return;
        const next = this.list(subjectKey).filter(function (n) {
          return n.id !== noteId;
        });
        storageAdapter.write('notes_' + subjectKey, next);
      },
      count(subjectKey) {
        return this.list(subjectKey).length;
      },
      totalCount() {
        return SUBJECTS.reduce(function (sum, s) {
          return sum + AsiesDB.notes.count(s.key);
        }, 0);
      }
    },

    progress: {
      recordVisit(subjectKey) {
        if (!isValidSubject(subjectKey)) return;
        const visits = storageAdapter.read('visits', {});
        visits[subjectKey] = new Date().toISOString();
        storageAdapter.write('visits', visits);
        storageAdapter.write('last_visited', subjectKey);
      },
      getLastVisited() {
        const key = storageAdapter.read('last_visited', null);
        return SUBJECTS.find(function (s) {
          return s.key === key;
        }) || null;
      }
    }
  };

  global.AsiesDB = AsiesDB;
})(window);
