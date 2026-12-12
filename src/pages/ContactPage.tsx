import { useState, FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { saveContactMessage } from '../utils/storage';
import { SALON_IMAGES } from '../data/media';
import { SmartImage } from '../components/SmartImage';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [topic, setTopic] = useState('Umumiy savol');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 5) {
      setError('Iltimos, ismingiz va xabaringizni to‘liq kiriting.');
      return;
    }
    setError('');
    saveContactMessage({
      id: `msg-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });
    setSent(true);
    setName('');
    setPhone('+998 ');
    setMessage('');
  };

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
            Bog‘lanish
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
            Aloqa va salon manzili
          </h1>
          <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
            Xizmatlar bo‘yicha maslahat olish, kelinlar to‘plamini muhokama qilish yoki taklif qoldirish uchun biz bilan bog‘laning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Information & Location Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#9B6156] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#261E1B]">
                    Toshkent Bosh Atelyesi
                  </h2>
                  <p className="mt-1 text-sm text-[#6E5F58] leading-relaxed">
                    Amir Temur shoh ko‘chasi, 88A, Yunusobod tumani, Toshkent 100084 (Bodomzor metro bekatidan 4 daqiqa piyoda).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F3ECE6]">
                <Clock className="w-5 h-5 text-[#9B6156] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#261E1B]">
                    Ish vaqti
                  </h2>
                  <p className="mt-1 text-sm text-[#6E5F58]">
                    Dushanba – Yakshanba: 09:00 – 21:00 (Dam olish kunlarisiz)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F3ECE6]">
                <Phone className="w-5 h-5 text-[#9B6156] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#261E1B]">
                    Telefon va Telegram
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#261E1B] tabular-nums">
                    +998 71 200 45 88
                  </p>
                  <p className="text-xs text-[#6E5F58] mt-0.5">
                    @beautybook_uz · Qabulxona har kuni aloqada
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F3ECE6]">
                <Mail className="w-5 h-5 text-[#9B6156] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#261E1B]">
                    Elektron pochta
                  </h2>
                  <p className="mt-1 text-sm text-[#6E5F58]">hello@beautybook.uz</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6DCD4] rounded-sm overflow-hidden">
              <div className="aspect-[16/9] bg-[#F3ECE6]">
                <SmartImage
                  src={SALON_IMAGES.heroInterior}
                  alt="BeautyBook saloniga tashrif"
                  fallbackTitle="Amir Temur 88A, Toshkent"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#9B6156]">Qulay avtoturargoh</p>
                <p className="mt-1 text-sm text-[#6E5F58]">
                  Mijozlarimiz uchun atelye hovlisida bepul qo‘riqlanadigan avtoturargoh mavjud.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-8">
              <h2 className="font-display text-3xl font-semibold text-[#261E1B]">
                Bizga xabar qoldiring
              </h2>
              <p className="mt-2 text-sm text-[#6E5F58]">
                Administratorimiz 30 daqiqa ichida siz bilan bog‘lanib, barcha savollaringizga javob beradi.
              </p>

              {sent && (
                <div className="mt-6 p-4 bg-[#FBF0F1] border border-[#B77D72] rounded-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#9B6156] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#261E1B]">
                      Xabaringiz muvaffaqiyatli yuborildi
                    </p>
                    <p className="text-xs text-[#6E5F58] mt-0.5">
                      Murojaatingiz uchun rahmat! Tez orada sizga qo‘ng‘iroq qilamiz.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#261E1B] mb-1.5"
                    >
                      Ismingiz *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ismingizni kiriting"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#261E1B] mb-1.5"
                    >
                      Telefon raqami
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] tabular-nums focus:outline-none focus:border-[#9B6156]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#261E1B] mb-1.5"
                  >
                    Murojaat mavzusi
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                  >
                    <option value="Umumiy savol">Umumiy savol</option>
                    <option value="Kelin to‘plami bo‘yicha maslahat">
                      Kelin to‘plami bo‘yicha maslahat
                    </option>
                    <option value="Soch bo‘yash diagnostikasi">
                      Soch bo‘yash diagnostikasi
                    </option>
                    <option value="Sovg‘a sertifikati buyurtmasi">
                      Sovg‘a sertifikati buyurtmasi
                    </option>
                    <option value="Hamkorlik taklifi">Hamkorlik taklifi</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-medium text-[#261E1B] mb-1.5"
                  >
                    Xabaringiz *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Savolingiz yoki murojaatingizni batafsil yozing..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="px-4 py-2.5 bg-[#FBF0F1] border border-[#B77D72] text-xs font-medium text-[#7D3A30] rounded-sm"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors min-h-[48px] cursor-pointer"
                >
                  Xabarni yuborish
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
