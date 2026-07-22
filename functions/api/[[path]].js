// طلبات الـ API (تسجيل الدخول + قراءة/كتابة البيانات) بتتحول
// لنفس الـ Worker عشان لوحة التحكم اللي بتتفتح من /admin تلاقي
// الـ API شغال على نفس الدومين (same-origin)
export async function onRequest(context) {
  return context.env.ADMIN_WORKER.fetch(context.request);
}
