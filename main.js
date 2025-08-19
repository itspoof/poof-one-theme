
// Replace the productId with your Salla product ID
const PRODUCT_ID = 'REPLACE_WITH_PRODUCT_ID';
function addToCart() {
  // Salla typical add-to-cart endpoint sample (adjust if needed)
  // window.location.href = `/cart/add/${PRODUCT_ID}?quantity=1`;
  // Fallback: scroll to contact/WhatsApp (for testing without backend)
  const btn = document.getElementById('buyNowBtn');
  btn.innerText = 'تم الإضافة للسلة ✓';
  btn.disabled = true;
  setTimeout(()=>{ btn.innerText = 'اشتري الآن'; btn.disabled=false;}, 2000);
}
