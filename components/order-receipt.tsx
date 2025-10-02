"use client"

import { useRef, useState } from "react"
import { FiCopy, FiCheckCircle } from "react-icons/fi"
import { Button } from "@/components/ui/button"

interface OrderReceiptProps {
  orderData: {
    fullName: string
    phone: string
    email: string
    address: string
    city: string
    products: Array<{
      id: number
      name: string
      price: number
      quantity: number
      image: string
      size?: string
    }>
    total: number
  }
}

export function OrderReceipt({ orderData }: OrderReceiptProps) {
  const receiptRef = useRef<HTMLDivElement>(null)
  const [isCopied, setIsCopied] = useState(false)
  const [isCopying, setIsCopying] = useState(false)

  const handleCopy = async () => {
    setIsCopying(true)
    try {
      const orderText = `
━━━━━━━━━━━━━━━━━━━━━━
🌸 Hijab Elegance by Asma 🌸
━━━━━━━━━━━━━━━━━━━━━━

📋 تأكيد الطلب

👤 معلومات العميل:
━━━━━━━━━━━━━━━━━━━━━━
الاسم: ${orderData.fullName}
📞 الهاتف: ${orderData.phone}
${orderData.email ? `📧 البريد: ${orderData.email}` : ""}
📍 العنوان: ${orderData.address}, ${orderData.city}

🛍️ المنتجات المطلوبة:
━━━━━━━━━━━━━━━━━━━━━━
${orderData.products
  .map(
    (product, index) => `
${index + 1}. ${product.name}
   ${product.size ? `المقاس: ${product.size}` : ""}
   الكمية: ${product.quantity}
   السعر: ${product.price * product.quantity} درهم
`,
  )
  .join("\n")}

━━━━━━━━━━━━━━━━━━━━━━
💰 المجموع الكلي: ${orderData.total} درهم
💵 طريقة الدفع: الدفع عند الاستلام
━━━━━━━━━━━━━━━━━━━━━━

✨ شكراً لثقتك في Hijab Elegance
سنتواصل معك قريباً لتأكيد التوصيل
      `.trim()

      await navigator.clipboard.writeText(orderText)
      setIsCopied(true)
    } catch (error) {
      console.error("Error copying to clipboard:", error)
      alert("حدث خطأ في نسخ المعلومات. يرجى المحاولة مرة أخرى.")
    } finally {
      setIsCopying(false)
    }
  }

  const handleWhatsApp = () => {
    if (!isCopied) return

    const whatsappNumber = "212612345678"
    const message = `مرحباً، أود تأكيد طلبي:\n\nالاسم: ${orderData.fullName}\nالهاتف: ${orderData.phone}\nالعنوان: ${orderData.address}, ${orderData.city}\nالمجموع: ${orderData.total} درهم`
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
        }}
      >
        <div
          ref={receiptRef}
          style={{
            backgroundColor: "#ffffff",
            padding: "32px",
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "#000000",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <img
              src="/logo.png"
              alt="Hijab Elegance"
              style={{ width: "128px", height: "128px", objectFit: "contain" }}
              crossOrigin="anonymous"
            />
          </div>

          {/* Title */}
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h2
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                color: "#111827",
                marginBottom: "8px",
                margin: "0 0 8px 0",
              }}
            >
              تأكيد الطلب
            </h2>
            <p style={{ color: "#6b7280", margin: "0" }}>شكراً لثقتك في Hijab Elegance</p>
          </div>

          {/* Customer Information */}
          <div
            style={{
              backgroundColor: "#fce7f3",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "24px",
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "#111827",
                marginBottom: "16px",
                margin: "0 0 16px 0",
              }}
            >
              معلومات العميل
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", color: "#374151" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: "600" }}>الاسم:</span>
                <span>{orderData.fullName}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: "600" }}>الهاتف:</span>
                <span dir="ltr">{orderData.phone}</span>
              </div>
              {orderData.email && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: "600" }}>البريد الإلكتروني:</span>
                  <span dir="ltr" style={{ fontSize: "14px" }}>
                    {orderData.email}
                  </span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: "600" }}>العنوان:</span>
                <span style={{ textAlign: "right", maxWidth: "300px" }}>
                  {orderData.address}, {orderData.city}
                </span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div style={{ marginBottom: "24px" }}>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "bold",
                color: "#111827",
                marginBottom: "16px",
                margin: "0 0 16px 0",
              }}
            >
              المنتجات المطلوبة
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {orderData.products.map((product, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "16px",
                    borderBottom: index < orderData.products.length - 1 ? "1px solid #e5e7eb" : "none",
                    paddingBottom: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      flexShrink: 0,
                      borderRadius: "8px",
                      overflow: "hidden",
                      backgroundColor: "#f3f4f6",
                    }}
                  >
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontWeight: "600", color: "#111827", margin: "0 0 4px 0" }}>{product.name}</h4>
                    {product.size && (
                      <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 4px 0" }}>المقاس: {product.size}</p>
                    )}
                    <p style={{ fontSize: "14px", color: "#6b7280", margin: "0" }}>الكمية: {product.quantity}</p>
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <p style={{ fontWeight: "bold", color: "#111827", margin: "0" }}>
                      {product.price * product.quantity} درهم
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div
            style={{
              backgroundColor: "#111827",
              color: "#ffffff",
              borderRadius: "8px",
              padding: "24px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "20px", fontWeight: "bold" }}>المجموع الكلي:</span>
              <span style={{ fontSize: "30px", fontWeight: "bold" }}>{orderData.total} درهم</span>
            </div>
            <p
              style={{ fontSize: "14px", color: "#d1d5db", marginTop: "8px", textAlign: "center", margin: "8px 0 0 0" }}
            >
              الدفع عند الاستلام
            </p>
          </div>

          {/* Footer */}
          <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "24px", borderTop: "1px solid #e5e7eb" }}>
            <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 8px 0" }}>سنتواصل معك قريباً لتأكيد التوصيل</p>
            <p style={{ fontSize: "12px", color: "#9ca3af", margin: "0" }}>Hijab Elegance by Asma</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Button
          onClick={handleCopy}
          disabled={isCopying || isCopied}
          size="lg"
          className="w-full text-lg"
          variant={isCopied ? "outline" : "default"}
        >
          {isCopying ? (
            "جاري النسخ..."
          ) : isCopied ? (
            <>
              <FiCheckCircle className="ml-2 h-5 w-5" />
              تم نسخ المعلومات بنجاح
            </>
          ) : (
            <>
              <FiCopy className="ml-2 h-5 w-5" />
              نسخ معلومات الطلب
            </>
          )}
        </Button>

        <Button
          onClick={handleWhatsApp}
          disabled={!isCopied}
          size="lg"
          className={`w-full text-lg ${isCopied ? "bg-green-600 hover:bg-green-700" : ""}`}
        >
          <svg className="ml-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          {isCopied ? "الآن يمكنك النقر على واتساب" : "يجب نسخ المعلومات أولاً"}
        </Button>

        {!isCopied && (
          <p style={{ fontSize: "14px", textAlign: "center", color: "#6b7280" }}>
            يرجى نسخ معلومات الطلب أولاً قبل التواصل عبر واتساب
          </p>
        )}
      </div>
    </div>
  )
}
