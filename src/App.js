import { Switch } from '@headlessui/react'
import { useRef, useEffect, useState } from 'react'

// Aşağıdaki Toggle bileşeni aç/kapat anahtarı (switch) olarak çalışmaktadır.
// Ancak şu anda bazı eksiklikler ve iyileştirilmesi gereken noktalar bulunmaktadır.
// Amacınız useRef kullanarak bileşeni daha sağlam ve kontrollü hale getirmektir.

// ✅ useRef kullanarak bileşenin önceki durumunu saklayın ve console.log ile her değişimde eski ve yeni değeri yazdırın.
// ✅ Toggle değişimlerini takip etmek için useRef kullanarak bir sayaç oluşturun (kaç kere açılıp kapandığını takip edin).
// ✅ useRef ile bileşene odaklanmayı sağlayın. Toggle bileşeni ilk yüklendiğinde otomatik olarak odaklansın.
// ✅ Toggle durumunun son halini kaydetmek için bir useRef değişkeni oluşturun ve bileşen kapandığında son durumu localStorage'a kaydedin.
// ✅ useRef ile bir DOM referansı oluşturarak, toggle bileşenine her tıklandığında hafifçe büyümesini sağlayın (örn: scale animasyonu).

// Bonus:
// ✨ Toggle açık/kapalı durumunda bileşenin genişliğini değiştirin:
//    - Açıkken w-16, kapalıyken w-11 olacak şekilde dinamik genişlik ayarlayın.
// ✨ Toggle değiştiğinde ikon değişimi ekleyin:
//    - Açıkken bir "güneş" ikonu (🌞), kapalıyken bir "ay" ikonu (🌙) gösterin.
// ✨ Butona basıldığında küçük bir vibrate efekti ekleyin (animate-wiggle gibi özel Tailwind animasyonu oluşturun).
// ✨ Switch'in durumuna göre arkaplanına blur ve backdrop-filter efekti ekleyerek cam efekti verin (backdrop-blur-md gibi).
// ✨ Toggle butonuna "arka plan değişimi" efekti ekleyin:
//    - Buton kapalıysa mat renkler, açık olduğunda gradient bir arka plan oluşturun.
// ✨ Kullanıcının Tab tuşuyla navigasyon yapabilmesini sağlamak için Tailwind'in focus-visible özelliklerini kullanın.
// ✨ peer özelliğini kullanarak toggle açıkken yanında ekstra bir bilgi gösterecek şekilde geliştirin (örn: "Premium aktif")

export default function Toggle() {
  const toggleRef = useRef(null) // DOM referansı
  const prevStateRef = useRef(false) // önceki durum
  const counterRef = useRef(0) // kaç kere değişti
  const lastStateRef = useRef(false) // son durumu saklamak

  const [enabled, setEnabled] = useState(() => {
    // localStorage’dan varsa yükle
    const saved = localStorage.getItem("toggleState")
    return saved ? JSON.parse(saved) : false
  })

  // ilk render’da toggle’a focus ver
  useEffect(() => {
    toggleRef.current?.focus()
  }, [])

  // prevState ve counter loglama
  useEffect(() => {
    console.log("Önceki durum:", prevStateRef.current, "Yeni durum:", enabled)
    prevStateRef.current = enabled
    counterRef.current += 1
    lastStateRef.current = enabled
    // son durumu localStorage’a kaydet
    localStorage.setItem("toggleState", JSON.stringify(enabled))
  }, [enabled])

  return (
    <div className="p-8 flex justify-center">
      <Switch.Group as="div" className="flex items-center">
        <Switch
          ref={toggleRef}
          checked={enabled}
          onChange={setEnabled}
          className={`relative inline-flex h-6 ${
            enabled ? "w-16 bg-gradient-to-r from-yellow-400 to-orange-500" : "w-11 bg-gray-300"
          } flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-all duration-300 ease-in-out transform-gpu focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              enabled ? "translate-x-10 scale-110" : "translate-x-1 scale-100"
            }`}
          >
            {enabled ? "🌞" : "🌙"}
          </span>
        </Switch>
        <Switch.Label as="span" className="ml-3 text-sm select-none">
          <span className="font-medium text-gray-900">Yıllık fatura</span>{" "}
          <span className="text-gray-500">(%10 Tasarruf Edin)</span>
        </Switch.Label>
        {/* peer özelliği ile ekstra bilgi */}
        <span className={`ml-4 text-sm font-semibold ${enabled ? "text-green-600" : "text-gray-400"}`}>
          {enabled ? "Premium aktif" : ""}
        </span>
      </Switch.Group>
    </div>
  )
}
