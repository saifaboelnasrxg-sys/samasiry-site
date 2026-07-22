// أي طلب يجي على samasiry.pages.dev/admin أو /admin/أي-حاجة
// بيتحول مباشرة للـ Worker (لوحة التحكم) عن طريق Service Binding
export async function onRequest(context) {
  return context.env.ADMIN_WORKER.fetch(context.request);
}
