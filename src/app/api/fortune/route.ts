import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const maxDuration = 60; // Extend Netlify timeout to 60 seconds


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, cards, category, profile } = body; 

    const apiKey = process.env.GEMINI_API_KEY;
    const currentYear = new Date().getFullYear();
    
    if (!apiKey) {
      await new Promise((resolve) => setTimeout(resolve, 3500));
      return NextResponse.json({
        success: true,
        data: {
          title: "Kozmik Analiz Sonucu",
          text: `SİMÜLASYON MODU AKTİF: Lütfen gerçek sonuçlar için GEMINI_API_KEY ekleyin.`,
          persona: "Mistik Bilge",
          date: new Date().toISOString()
        }
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); 

    let prompt = "";
    let title = "Kozmik Analiz";

    // Destekleyici Profil Metni
    const pInfo = profile ? `
      Doğum Tarihi: ${profile.birthDate}
      Doğum Saati: ${profile.birthTime || "Bilinmiyor"}
      Doğum Yeri: ${profile.birthPlace}
      Cinsiyet: ${profile.gender}
      Mevcut Durum: ${profile.currentStatus || "Belirtilmedi"}
    ` : "";

    if (type === "tarot") {
      title = "Kozmik Tarot Analizi";
      prompt = `Sen mistik, sezgileri çok güçlü, oldukça lüks ve premium hissettiren bir tarot okuyucususun. Kullanıcı şu 3 tarot kartını seçti: ${cards?.join(', ')}. 
Lütfen bu kartlara dayanarak "Aşk", "Kariyer" ve "Ruhsal Durum" başlıkları altında, son derece etkileyici, detaylı ve şiirsel bir dille fal bak. Paragraflar halinde, en az 400 kelime olsun.`;
    
    } else if (type === "coffee") {
      title = "Geleneksel Kahve Falı";
      prompt = `Sen tecrübeli bir Türk kahve falı yorumcususun. Yıllardır fincan okuyan, sembol ve şekilleri yorumlama konusunda derin bilgiye sahip bir falcısın.
Benim için bir kahve falı seansı gerçekleştir. Şimdi fincanımı açtım. Lütfen rastgele semboller oluştur ve onları yorumla.
Yorumunu şu şekilde yap:
1. Her sembolü geleneksel Türk kahve falı geleneğine göre açıkla
2. Aşk, para, sağlık ve genel gelecek hakkında mesajlar ver
3. "Ama dikkat et..." şeklinde uyarılar ekle
4. Fincanda gördüğün genel enerjiyi özetle
5. Kapanışta geleneksel bir fal sözü veya dua ile bitir.
Doğal ve samimi bir dil kullan, çok uzun ve destansı olsun.`;
    
    } else if (type === "angel") {
      title = "Günlük Melek Mesajı";
      prompt = `Sen evrenin kadim bir rehberisin. Lütfen kısa, sevgi dolu, ilham verici ve umut dolu 2 paragraflık bir spiritüel melek mesajı oluştur. Kullanıcının gününü aydınlatsın. İçinde ufak mistik bir tavsiye de olsun. Doğal ve şefkatli bir dil kullan.`;
      
    } else if (type === "dream") {
      title = "Gizemli Rüya Tabiri";
      const { dream } = body;
      prompt = `Sen kadim bir rüya okuyucususun. Kullanıcı şu rüyayı gördü: "${dream}". 
Lütfen bu rüyayı psikolojik değil, tamamen mistik, ezoterik ve ruhsal semboller üzerinden yorumla. Rüyadaki detayları kullanarak şaşırtıcı ve gizemli bir tabir yap. "Rüyanın Kozmik Mesajı" ve "Dikkat Etmen Gerekenler" başlıkları olsun.`;
    
    } else if (type === "astrology_advanced") {
      // Kategori bazlı gelişmiş promptlar
      switch (category) {
        case "birth_chart":
          title = "Doğum Haritası Analizi";
          prompt = `Sen deneyimli bir astroloji uzmanısın. Doğum haritamı çıkarıp detaylı bir analiz yap.\n${pInfo}\nLütfen şu konuları analiz et: 1. Güneş burcum, yükselen burcum ve Ay burcumu belirle. 2. Gezegen konumlarını ve ev dağılımları. 3. Kişiliğimin güçlü ve zayıf yönleri. 4. ${currentYear} yılı için genel yaşam öngörüsü. 5. Aşk, kariyer ve sağlık alanlarında öneriler.`;
          break;
        case "love_relationship":
          title = "Aşk ve İlişki Falı";
          prompt = `Doğum bilgilerime göre aşk ve ilişki hayatımı analiz et.\n${pInfo}\nBilmek istediğim konular: 1. Nasıl bir partner bana uygun? Hangi burçlarla uyumum yüksek? 2. ${currentYear} yılında aşk hayatımda neler bekleniyor? 3. İlişkilerimde tekrar eden kalıplar veya dikkat etmem gereken noktalar neler? 4. Doğru kişiyle tanışma ihtimalimin en yüksek olduğu dönemler hangileri? 5. Mevcut veya gelecekteki ilişkimi güçlendirmek için ne yapmalıyım?`;
          break;
        case "career_finance":
          title = "Kariyer ve Para Analizi";
          prompt = `Doğum haritama göre kariyer ve finansal durumumu analiz et.\n${pInfo}\nŞu konularda bilgi ver: 1. Hangi meslekler ve sektörler bana daha uygun? 2. ${currentYear} yılında kariyer ve para konusunda ne gibi gelişmeler olabilir? 3. Finansal açıdan dikkat etmem gereken dönemler var mı? 4. Yatırım veya tasarruf konusunda öneriler. 5. Kariyerimde yükselme veya fırsat yakalama dönemi ne zaman?`;
          break;
        case "yearly_2026":
          title = `${currentYear} Yıllık Fal`;
          prompt = `${currentYear} yılı için ayrıntılı bir yıllık fal analizi yap.\n${pInfo}\nLütfen ay ay veya mevsimsel olarak analiz et: 1. Hangi aylar benim için en verimli ve şanslı? 2. Hangi dönemlerde dikkatli olmam gerekiyor? 3. Aşk, kariyer, sağlık ve finans alanlarında yıllık genel değerlendirme. 4. ${currentYear} yılının benim için en önemli teması veya dersi ne olacak? 5. Yıl sonunda kendimi nerede görmem bekleniyor?`;
          break;
        case "personality":
          title = "Derin Kişilik Analizi";
          prompt = `Doğum bilgilerime dayanarak kapsamlı bir kişilik analizi yap.\n${pInfo}\nAnaliz et: 1. Temel kişilik özelliklerim neler? Başkalarından farklı kılan yönlerim? 2. Güçlü yanlarım ve geliştirmem gereken alanlar. 3. İnsanların beni dışarıdan nasıl gördüğü ile gerçek benliğim arasındaki fark. 4. Gizli yeteneklerim ve potansiyelim. 5. Stresle başa çıkma tarzım ve duygusal kalıplarıma dair bilgiler.`;
          break;
        case "partner_compatibility":
          title = "İkili Uyum Analizi";
          prompt = `İki kişinin doğum bilgilerine göre uyum analizi yap.\nBenim bilgilerim: ${pInfo}\n(Not: Partner bilgileri tam girilmemişse genel bir ideal partner uyum analizi yap). Lütfen şu konuları analiz et: 1. Burç ve gezegen uyumumuz nasıl? 2. İlişkide güçlü yanlarımız ve potansiyel çatışma noktaları. 3. İletişim tarzlarımız birbirini tamamlıyor mu? 4. Bu ilişkinin uzun vadeli potansiyeli nedir? 5. İlişkiyi daha sağlıklı yürütmek için öneriler.`;
          break;
        case "job_change":
          title = "Girişim ve İş Değişimi";
          prompt = `İş değiştirmeyi veya kendi işimi kurmayı düşünüyorum. Zamanlamayı analiz et.\n${pInfo}\nŞu soruları yanıtla: 1. ${currentYear} yılı büyük değişiklikler için uygun bir yıl mı? 2. Harekete geçmek için en uygun aylar veya dönemler hangileri? 3. Dikkat etmem gereken riskler ve engeller neler? 4. Girişimcilik mi yoksa kurumsal çalışma mı bana daha uygun? 5. Bu sürece bana destek olabilecek faktörler neler?`;
          break;
        case "health":
          title = "Sağlık Astrokartı";
          prompt = `Doğum haritama göre sağlık durumumu ve eğilimlerimi analiz et.\n${pInfo}\nAnaliz et: 1. Vücudumda hassas veya zayıf olan bölgeler nereler? 2. ${currentYear} yılında sağlık açısından nelere dikkat etmeliyim? 3. Bana uygun egzersiz ve beslenme önerileri. 4. Ruhsal ve zihinsel sağlığım hakkında değerlendirme. 5. Enerji seviyemin en yüksek ve en düşük olduğu dönemler.`;
          break;
        case "advanced_analysis":
          title = "İleri Seviye Astroloji";
          prompt = `Sen üst düzey bir astroloji ve numeroloji uzmanısın. Doğum bilgilerimi kullanarak derinlemesine bir analiz yap.\n${pInfo}\nLütfen şu konuları titizlikle analiz et. Yüzeysel yorumlar yapma, detaya in: 1. Doğum haritasındaki gezegen açılarını (konjunksiyon, kare, üçgen vb.) yorumla. 2. Hayat amacım ve karmik derslerim hakkında bilgi ver. 3. Yakın dönemde beni bekleyen önemli dönüşum noktaları. 4. Uygun meslekler, yaşam tarzı ve ilişkiler konusunda spesifik öneriler. 5. Zayıf noktaları ve potansiyel sorunları da açıkça belirt. Doğrudan konuya gir.`;
          break;
        default:
          title = "Astroloji Yorumu";
          prompt = `Doğum haritama göre beni ne bekliyor?\n${pInfo}`;
      }
    }

    // Ortak ayarlar
    prompt += "\n\n(Lütfen cevabını tamamen Markdown formatında, net paragraflar halinde ve zengin bir dille yaz. Kesinlikle çok detaylı olsun.)";

    const result = await model.generateContent(prompt);
    const textResponse = result.response.text();

    return NextResponse.json({
      success: true,
      data: {
        title: title,
        text: textResponse,
        persona: "Aura Astrolog",
        date: new Date().toISOString()
      }
    });

  } catch (error: any) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ success: false, error: "Kozmik bağlantı koptu..." }, { status: 500 });
  }
}
