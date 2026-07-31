// ==========================================
// EC機能 ＆ カート処理ロジック
// ==========================================

// カートの中身を記憶する配列
let cart = [];

// DOM要素の取得
const cartIconBtn = document.getElementById('cart-icon-btn');
const cartModal = document.getElementById('cart-modal');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartCount = document.getElementById('cart-count');
const cartItemsList = document.getElementById('cart-items-list');
const cartTotalPrice = document.getElementById('cart-total-price');
const toast = document.getElementById('toast');
const menuCheckbox = document.getElementById('menu-btn');
const navLinks = document.querySelectorAll('.nav-link');

// 1. 各「カートに追加」ボタンのクリックイベントを設定
const addCartButtons = document.querySelectorAll('.btn-add-cart');
addCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    // ボタンのカスタム属性から商品データを取得
    const id = button.getAttribute('data-id');
    const name = button.getAttribute('data-name');
    const price = parseInt(button.getAttribute('data-price'), 10);

    // カートに追加
    addToCart(id, name, price);
    
    // ④ ポップアップ（トースト）を表示
    showToast();
  });
});

// 2. カート配列へ商品を追加・更新する処理
function addToCart(id, name, price) {
  // すでに同じ商品がカートにあるか確認
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }

  // 表示の更新
  updateCartDOM();
}

// 3. カートの見た目（バッジ個数やモーダル内リスト）を更新
function updateCartDOM() {
  // 右上バッジの総数を計算
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  if (cartCount) cartCount.textContent = totalQuantity;

  if (!cartItemsList) return;

  // カート内の一覧をクリア
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<p class="empty-message">カートに商品がありません。</p>';
    if (cartTotalPrice) cartTotalPrice.textContent = '¥0';
    return;
  }

  // 合計金額の計算用
  let totalPrice = 0;

  // 商品リストのHTMLを1つずつ生成して追加
  cart.forEach(item => {
    const itemCost = item.price * item.quantity;
    totalPrice += itemCost;

    const itemRow = document.createElement('div');
    itemRow.classList.add('cart-item');
    itemRow.innerHTML = `
      <div>
        <strong>${item.name}</strong> <br>
        <small>¥${item.price.toLocaleString()} &times; ${item.quantity}</small>
      </div>
      <div>¥${itemCost.toLocaleString()}</div>
    `;
    cartItemsList.appendChild(itemRow);
  });

  // 総計金額を表示
  if (cartTotalPrice) cartTotalPrice.textContent = `¥${totalPrice.toLocaleString()}`;
}

// 4. ④ カート追加時のポップアップ表示
function showToast() {
  if (!toast) return;
  toast.classList.add('show');
  // 2.5秒後に自動で隠す
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// 5. ⑤ カート画面（モーダル）の開閉イベント
if (cartIconBtn && cartModal) {
  cartIconBtn.addEventListener('click', () => {
    cartModal.classList.add('show');
  });
}

if (cartCloseBtn && cartModal) {
  cartCloseBtn.addEventListener('click', () => {
    cartModal.classList.remove('show');
  });
}

// スマホメニュー：リンクをクリックしたら自動で閉じる仕組み
if (navLinks && menuCheckbox) {
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuCheckbox.checked = false; // チェックボックスをオフにしてメニューを閉じる
    });
  });
}

// マイページ：会員情報変更の擬似保存
function saveProfile(event) {
  event.preventDefault(); // 画面のリロードを防ぐ
  const nameInput = document.getElementById('user-name');
  const name = nameInput ? nameInput.value : '';
  alert(`${name} 様の会員情報を更新しました！（デモ動作）`);
}


// ==========================================
// ★ ここから追加：キャンペーンポップアップ処理
// ==========================================

const campaignBanner = document.getElementById('campaignBanner');
const campaignModal = document.getElementById('campaignModal');
const campaignCloseBtn = document.getElementById('campaignCloseBtn');
const campaignShopBtn = document.getElementById('campaignShopBtn');

// 1. 右下の案内アイコンを押したらポップアップを開く
if (campaignBanner && campaignModal) {
  campaignBanner.addEventListener('click', () => {
    campaignModal.classList.add('is-active');
  });
}

// 2. 「×ボタン」を押したらポップアップを閉じる
if (campaignCloseBtn && campaignModal) {
  campaignCloseBtn.addEventListener('click', () => {
    campaignModal.classList.remove('is-active');
  });
}

// 3. 「お買い物を続けるボタン」を押しても閉じる
if (campaignShopBtn && campaignModal) {
  campaignShopBtn.addEventListener('click', () => {
    campaignModal.classList.remove('is-active');
  });
}

// 4. モーダルの外側（背景の黒部分）を押したら閉じる
window.addEventListener('click', (e) => {
  // カートモーダルの背景クリック処理
  if (cartModal && e.target === cartModal) {
    cartModal.classList.remove('show');
  }
  // キャンペーンモーダルの背景クリック処理
  if (campaignModal && e.target === campaignModal) {
    campaignModal.classList.remove('is-active');
  }
});



document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  
  let currentIndex = 0;
  const intervalTime = 5000; // 切り替わる間隔（5秒ごと）

  // 最初の画像を表示状態にする
  slides[0].classList.add('active');

  function showNextSlide() {
    // 現在表示されている画像から active クラスを外す
    slides[currentIndex].classList.remove('active');

    // 次の画像のインデックスを計算
    currentIndex = (currentIndex + 1) % totalSlides;

    // 次の画像に active クラスを付与してフェードインさせる
    slides[currentIndex].classList.add('active');
  }

  // 自動再生のタイマーをセット
  setInterval(showNextSlide, intervalTime);
});