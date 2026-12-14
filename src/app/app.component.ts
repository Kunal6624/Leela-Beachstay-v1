import { Component, HostListener, OnDestroy, computed, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  // ---- EDIT THESE ----
  name = 'Leela BeachSide Stay';
  phone = '917972421557';            // country code 91 + number, digits only
  phoneShow = '+91 79724 21557';
  address = 'Leela , At Kashid chikani, MAHARASTRA 402202';
  mapQuery = 'LEELA - BEACHSIDE STAY'; // dummy location - replace with your address
  // Photos: Unsplash photo IDs OR your own paths like '/rooms/sea-view.jpg'
  // All numbers, prices, policies, reviews and FAQs below are SAMPLE content - replace with yours.
  // --------------------

  nav = [['About', 'about'], ['Rooms', 'rooms'], ['Food', 'food'], ['Gallery', 'gallery'], ['Reviews', 'reviews'], ['Location', 'location']];
  heroImgs = [{ src: '/images/hero.jpg', pos: 'center 60%' }, { src: '/images/pool.jpg', pos: 'center 58%' }, { src: '/images/dinner.jpg', pos: 'center' }, { src: '/images/lawn.jpg', pos: 'center' }];
  words = ['Your', 'Beach', 'Getaway', 'Starts'];
  stats = [
    { v: 700, s: '+', l: 'Happy guests' }, { v: 350, s: '+', l: 'Bookings completed' }, { v: 275, s: '+', l: '5-star reviews' },
    { v: 4.8, s: '/5', l: 'Average rating' }, { v: 800, s: '+', l: 'Meals served' }, { v: 5, s: '+', l: 'Years of hospitality' }
  ];
  aboutImgs = ['/images/pool.jpg', '/images/hero.jpg', '/images/dining.jpg', '/images/lawn.jpg', '/images/room.jpg'];
  aboutPoints = ['Swimming pool surrounded by palms', 'Fairy-lit lawn with outdoor seating', 'Clean, comfortable AC rooms', 'Free parking in the courtyard', 'Home-style meals in the garden', 'Hosts always on hand for tips'];
  rooms = [
    { tier: 'Premium', icon: '💎', price: 4500, rating: 5.0, tag: 'Our room', ct: '#ffffff', c1: '#b39bff', c2: '#6a45ff', pos: 'center',
      blurb: 'A comfortable stay with access to our garden, pool and home-style dining.',
      feats: ['Air-conditioned room', 'Comfortable double bed', 'LED TV & free Wi-Fi', 'Daily breakfast for 2', 'Free parking'],
      imgs: ['/images/room.jpg', '/images/pool.jpg', '/images/dinner.jpg', '/images/dining.jpg', '/images/lawn.jpg', '/images/hero.jpg', '/images/logo-night.jpg', '/images/room.jpg', '/images/pool.jpg', '/images/dinner.jpg', '/images/dining.jpg', '/images/lawn.jpg', '/images/hero.jpg', '/images/logo-night.jpg', '/images/room.jpg'] }
  ];
  // FOOD: 10 sections. Add your own speciality in each block's `special` field. Photos: '/images/x.jpg' or an Unsplash id.
  foods = [
    { icon: '🍳', t: 'Breakfast', blog: 'Start the day with a relaxed breakfast inspired by familiar home cooking. Choose something warm and savoury, pair it with eggs or toast, and enjoy fresh fruit alongside. The highlight is neer dosa: soft rice crepes made for scooping up coconut chutney and lingering over another cup of chai.', tag: 'Included', time: '8:00 – 10:30 AM', d: 'A fresh, filling start to the day, served on the lawn.', items: ['Poha, upma or aloo paratha', 'Eggs made your way', 'Toast, jam & fresh fruit'], special: 'Fluffy neer dosa with coconut chutney', img: 'photo-1567620905732-2d1ec7ab7445', g: '#f2a65a,#ffd88a' },
    { icon: '🍛', t: 'Home-style Lunch', blog: 'A home-style thali brings together comforting everyday flavours: dal, seasonal vegetables, rice, fresh breads and small accompaniments. Each part balances the next, so dal and sabzi taste just as satisfying as bhakri with pithla. It is a generous midday meal made to be enjoyed slowly.', tag: '₹250 / person', time: '1:00 – 3:00 PM', d: 'A hearty thali cooked fresh every day.', items: ['Dal, sabzi & rice', 'Rotis or bhakri', 'Salad, papad & sweet'], special: 'Bhakri with pithla', img: 'photo-1565557623262-b51c2513a641', g: '#a3472b,#f2a65a' },
    { icon: '☕', t: 'Chai & Snacks', blog: 'As the afternoon cools, gather for masala chai and a plate of crisp, savoury snacks. Kanda bhaji is the star: thinly sliced onions folded into spiced batter and fried until golden. The contrast of crunchy edges, soft centres and warm ginger chai makes this a simple, satisfying pause.', tag: 'From ₹80', time: '5:00 – 7:00 PM', d: 'Light bites for a lazy evening by the pool.', items: ['Onion bhaji & pakoras', 'Sandwiches & fries', 'Masala chai & coffee'], special: 'Crispy kanda bhaji with ginger chai', img: 'photo-1504674900247-0877df9cc836', g: '#2f7a4d,#9ad66f' },
    { icon: '🌙', t: 'Garden Dinner', blog: 'Dinner in the garden turns a meal into an easy evening outdoors. Settle in beneath the lights and enjoy familiar mains with fresh breads and rice. A Konkan-style chicken sukka brings toasted spices and a rich, savoury finish, especially when paired with rice bhakri and shared around the table.', tag: '₹350 / person', time: '8:00 – 10:00 PM', d: 'Dine under fairy lights on our lawn.', items: ['Veg & non-veg mains', 'Fresh rotis & rice', 'Dessert of the day'], special: 'Chicken sukka with rice bhakri', img: '/images/dinner.jpg', g: '#143a5c,#f2a65a' },
    { icon: '🔥', t: 'BBQ & Seafood', blog: 'A barbecue is best enjoyed slowly, with food coming straight from the grill to the table. Seafood and chicken take on smoky edges while vegetables add a lighter, charred bite. The tandoori pomfret is the centrepiece: seasoned for a bold crust and served hot for everyone to share.', tag: 'On request', time: 'Order a day before', d: 'Grills and the catch of the day.', items: ['Grilled fish & prawns', 'Chicken tikka', 'Veg skewers'], special: 'Tandoori pomfret', img: 'photo-1555939594-58d7cb561ad1', g: '#a3472b,#2b1a3a' },
    { icon: '🥗', t: 'Veg, Jain & Kids', blog: 'Good food should make everyone at the table feel included. This selection can be kept mild, made vegetarian, or prepared Jain-style without onion and garlic when requested. A gently spiced paneer curry offers a comforting centrepiece, with simple options alongside for younger guests and lighter appetites.', tag: 'Always available', time: 'All day', d: 'Tell us what you like and we will cook it.', items: ['Pure veg options', 'Jain meals on request', 'Kid-friendly dishes'], special: 'Jain-style paneer curry', img: '/images/dining.jpg', g: '#0f6e8c,#2bd4c0' },
    { icon: '🐟', t: 'Seafood Thali', blog: 'A coastal thali brings the flavours of the Konkan coast together on one plate. Fish curry, fried fish, prawns, steamed rice and cooling sol kadhi each bring a different texture and taste. The surmai thali is a satisfying way to explore the day’s seafood with familiar coastal accompaniments.', tag: '₹450 / person', time: '1:00 – 3:00 PM', d: 'Our coastal signature, made from the day’s fresh catch.', items: ['Fish curry & fried fish', 'Prawns masala', 'Steamed rice & sol kadhi'], special: 'Surmai fish thali', img: 'photo-1414235077428-338989a2e8c0', g: '#0f6e8c,#143a5c' },
    { icon: '🥥', t: 'Drinks & Mocktails', blog: 'Take a refreshing break from the sun with something cool and bright. Fresh coconut water, lime soda and fruit mocktails offer lighter choices, while kokum sherbet brings a distinctive sweet-tart note. Served chilled, these drinks pair easily with a snack or make a welcome pause after the beach.', tag: 'From ₹60', time: 'All day', d: 'Cool drinks for warm beach days.', items: ['Fresh coconut water', 'Lime soda & lassi', 'Fruit mocktails'], special: 'Kokum sherbet', img: 'photo-1544145945-f90425340c7e', g: '#e0527a,#ffb020' },
    { icon: '🍮', t: 'Sweets & Desserts', blog: 'A little sweetness makes a meal feel complete. Traditional favourites bring coconut, jaggery and warm spice to the table, with modak as the special treat. Served warm with a touch of ghee, it has a soft, tender centre and a fragrant finish worth saving room for.', tag: 'From ₹90', time: 'After meals', d: 'A little sweet to end the meal.', items: ['Ukadiche modak', 'Gulab jamun', 'Coconut ladoo'], special: 'Warm modak with ghee', img: 'photo-1578985545062-69928b1d9587', g: '#8b4a2b,#f2a65a' },
    { icon: '🧺', t: 'Room Service & Picnic', blog: 'Take the meal at your own pace, whether that means a quiet bite in your room or a picnic outdoors. A hamper can bring together easy-to-carry favourites for a beach day, while packed breakfast makes an early start simpler. Ask the hosts to plan something that suits your outing.', tag: 'On request', time: '8:00 AM – 10:00 PM', d: 'Meals in your room or a hamper for the beach.', items: ['Room-service meals', 'Picnic hampers', 'Packed breakfast'], special: 'Beach picnic basket for two', img: 'photo-1512621776951-a57141f2eefd', g: '#2f7a4d,#ffd88a' }
  ];
  // CUISINES: edit freely. spice is 1 (mild) to 5 (very hot).
  cuisines = [
    { icon: '🌴', name: 'Malvani & Konkani' },
    { icon: '🍝', name: 'Continental' }
  ];  malvaniLoops = [
    { title: 'Non-veg', dishes: [
      { icon: '🐟', t: 'Surmai fish thali', blog: 'A coastal plate built around surmai, served with rice and Malvani flavours. A hearty way to enjoy the catch with the warmth of coconut and spice.', img: 'photo-1414235077428-338989a2e8c0', g: '#0f6e8c,#143a5c' },
      { icon: '🍗', t: 'Chicken sukka', blog: 'Chicken sukka brings together a savoury masala, toasted spices and the comforting flavours of the Konkan coast. Enjoy it with rice bhakri for a satisfying meal.', img: '/images/dinner.jpg', g: '#143a5c,#f2a65a' },
      { icon: '🍤', t: 'Prawns masala', blog: 'Prawns cooked with a bold coastal masala make a flavourful Malvani favourite. The spice and coconut bring depth to each bite, best enjoyed with steamed rice.', img: 'photo-1555939594-58d7cb561ad1', g: '#a3472b,#2b1a3a' }
    ] },
    { title: 'Veg', dishes: [
      { icon: '🥘', t: 'Bhakri with pithla', blog: 'A much-loved combination of warm bhakri and comforting pithla. Simple ingredients and a homestyle preparation make this a filling taste of everyday Maharashtrian cooking.', img: 'photo-1565557623262-b51c2513a641', g: '#a3472b,#f2a65a' },
      { icon: '🍛', t: 'Jain-style paneer', blog: 'A gently spiced paneer curry prepared without onion and garlic on request. It is a comforting vegetarian choice, served with rice or fresh breads.', img: '/images/dining.jpg', g: '#0f6e8c,#2bd4c0' },
      { icon: '🥥', t: 'Malvani veg curry', blog: 'Seasonal vegetables meet coconut and fragrant coastal masala in this hearty curry. Ask for the spice level that suits you and pair it with rice or bhakri.', img: 'photo-1512621776951-a57141f2eefd', g: '#2f7a4d,#ffd88a' }
    ] },
    { title: 'Breakfast special', dishes: [
      { icon: '🥞', t: 'Neer dosa', blog: 'Soft, delicate neer dosa is a coastal breakfast favourite. Pair the rice crepes with coconut chutney and chai for a relaxed start to the day.', img: 'photo-1567620905732-2d1ec7ab7445', g: '#f2a65a,#ffd88a' },
      { icon: '🍲', t: 'Poha & upma', blog: 'A warm, savoury breakfast made for an easy morning. Poha and upma bring familiar homestyle flavours before a day by the beach.', img: 'photo-1498837167922-ddd27525d352', g: '#f2a65a,#9ad66f' },
      { icon: '🍳', t: 'Aloo paratha', blog: 'A golden paratha filled with spiced potato makes a hearty breakfast. Enjoy it warm with a cup of chai before heading out.', img: 'photo-1525351484163-7529414344d8', g: '#a3472b,#ffd88a' }
    ] }
  ];
  continentalCards = [
    { icon: '🍝', t: 'Garden pasta', blog: 'A comforting pasta dish with familiar, mild flavours. Enjoy it as a relaxed lunch after a morning by the sea, with a fresh and simple garden-style touch.', img: 'photo-1473093295043-cdd812d0e601', g: '#2f7a4d,#ffd88a' },
    { icon: '🥪', t: 'Grilled sandwich', blog: 'A crisp, golden sandwich makes an easy and satisfying bite. It is a familiar favourite for a light meal, served warm with a simple side.', img: 'photo-1528735602780-2552fd46c7af', g: '#a3472b,#f2a65a' },
    { icon: '🍳', t: 'Omelette', blog: 'A freshly cooked omelette is a simple breakfast classic. Soft eggs and gentle seasoning make it a comforting choice alongside toast and a hot cup of chai.', img: 'photo-1525351484163-7529414344d8', g: '#f2a65a,#ffd88a' },
    { icon: '🥗', t: 'Garden salad', blog: 'A light salad brings a fresh, crisp option to the table. Seasonal vegetables and a simple dressing make it an easy companion to a larger meal or a refreshing choice on its own.', img: 'photo-1512621776951-a57141f2eefd', g: '#0f6e8c,#2bd4c0' }
  ];  amenities = [['❄️', 'Air conditioning'], ['📶', 'Fast Wi-Fi'], ['🍳', 'Fresh breakfast'], ['🅿️', 'Free parking'], ['🔒', '24x7 security'], ['🌿', 'Garden lawn'], ['🏊', 'Swimming pool'],['🍽️', 'Outdoor dining']];
  galleryPhotos = ['/images/hero.jpg', '/images/pool.jpg', '/images/room.jpg', '/images/dinner.jpg', '/images/dining.jpg', '/images/logo-night.jpg', '/images/lawn.jpg'];
  gallery = Array.from({ length: 56 }, (_, i) => ({ id: i, src: this.galleryPhotos[i % this.galleryPhotos.length], cap: `Leela BeachStay photo ${i + 1}` }));
  experiences = [['🏊', 'Poolside days', 'Relax by the water', '/images/pool.jpg'], ['🍽️', 'Garden dining', 'Meals under the palms', '/images/dining.jpg'], ['✨', 'Fairy-light evenings', 'The lawn after dark', '/images/lawn.jpg'], ['🌴', 'Garden strolls', 'Coconut & banana groves', '/images/dinner.jpg']];
  nearby = [['🏖️', 'Calangute Beach', '2 min walk'], ['🍽️', 'Beach shacks & cafes', '5 min walk'], ['🛍️', 'Local market', '10 min'], ['🏰', 'Aguada Fort', '25 min'], ['✈️', 'Airport', '45 min'], ['🚆', 'Railway station', '40 min']];
  policies = [['🕛', 'Check-in', 'From 12:00 PM'], ['🕚', 'Check-out', 'By 11:00 AM'], ['🪪', 'ID proof', 'Required for all guests'], ['💳', 'Payment', 'UPI, cash, cards'], ['🐾', 'Pets', 'Ask us first'], ['🔁', 'Cancellation', 'Free up to 48 hours before']];
  reviews = [
    { n: 'Ananya R.', c: 'Mumbai', t: 'Woke up to waves every morning. The hosts made us feel like family.' },
    { n: 'Rahul & Meera', c: 'Pune', t: 'Spotless rooms, great breakfast and the beach right outside.' },
    { n: 'Daniel K.', c: 'London', t: 'Booked in minutes on WhatsApp. Easy, friendly and good value.' }
  ];
  faqs = [
    ['How do I book a room?', 'Tap any WhatsApp button and send us your dates and number of guests. We confirm availability and share payment details there.'],
    ['Is breakfast included?', 'Yes, a fresh breakfast is included with every room.'],
    ['Do you arrange airport pickup?', 'Yes. Message us your flight details and we will arrange a taxi at a fair rate.'],
    ['Is parking available?', 'Free parking is available for cars and scooters.'],
    ['Can I get an early check-in or late check-out?', 'Often yes, depending on the day. Ask us on WhatsApp.']
  ];

  // sea wave paths (viewBox 2880x200; period must divide 1440 so the loop is seamless)
  wBack = this.wavePath(1440, 16, 62, true);
  wMid = this.wavePath(720, 14, 98, true);
  wFront = this.wavePath(480, 12, 132, true);
  wFoam = this.wavePath(480, 12, 132, false);
  wavePath(period: number, amp: number, base: number, closed: boolean) {
    let d = `M0,${base} Q${period / 4},${base - amp * 2} ${period / 2},${base}`;
    for (let x = period; x <= 2880; x += period / 2) d += ` T${x},${base}`;
    return closed ? d + ' L2880,200 L0,200Z' : d;
  }

  theme = signal<'light' | 'dark'>('light');
  scrolled = signal(false);
  menuOpen = signal(false);
  idx = signal(0);
  viewer = signal<{ imgs: string[]; i: number } | null>(null);
  selectedFood = signal<any>(null);
  foodIdx = signal(0);
  picked = signal<any>(null);
  pi = signal(0);
  ok = signal<Set<string>>(new Set());   // gallery photos that actually exist
  limit = signal(60);
  shown = computed(() => this.gallery.filter(g => this.ok().has(g.src)));
  list = computed(() => this.shown().slice(0, this.limit()));
  mapUrl: SafeResourceUrl;
  private timer: any;
  private foodTimer: any;
  private foodPauseUntil = 0;
  private foodHovered = false;
  private foodTouchStartX: number | null = null;
  private foodWheelReadyAt = 0;

  constructor(s: DomSanitizer) {
    this.mapUrl = s.bypassSecurityTrustResourceUrl('https://www.google.com/maps?q=' + encodeURIComponent(this.mapQuery) + '&output=embed');
    this.timer = setInterval(() => this.idx.update(i => (i + 1) % this.heroImgs.length), 6000);
    this.foodTimer = setInterval(() => {
      if (!this.foodHovered && Date.now() >= this.foodPauseUntil) this.moveFood(1, true);
    }, 3000);
    new Set(this.gallery.map(g => g.src)).forEach(src => { const im = new Image(); im.onload = () => this.ok.update(o => new Set(o).add(src)); im.src = src; });
    let saved: string | null = null;
    try { saved = localStorage.getItem('theme'); } catch {}
    this.setTheme(saved === 'dark' ? 'dark' : 'light');
  }
  ngOnDestroy() { clearInterval(this.timer); clearInterval(this.foodTimer); }
  @HostListener('window:scroll') onScroll() { this.scrolled.set(window.scrollY > 60); }
  get galImgs() { return this.list().map(g => g.src); }
  loadMore() { this.limit.update(n => n + 12); }
  get expImgs() { return this.experiences.map(e => e[3]); }
  get foodImgs() { return this.foods.map(f => f.img); }
  foodOffset(i: number) {
    const total = this.foods.length;
    let offset = (i - this.foodIdx() + total) % total;
    if (offset > total / 2) offset -= total;
    return offset;
  }
  setFoodSlide(i: number) { this.foodIdx.set(i); this.pauseFoodAutoplay(); }
  moveFood(direction: number, autoplay = false) {
    this.foodIdx.update(i => (i + direction + this.foods.length) % this.foods.length);
    if (!autoplay) this.pauseFoodAutoplay();
  }
  pauseFoodAutoplay() { this.foodPauseUntil = Date.now() + 3000; }
  setFoodHover(hovered: boolean) { this.foodHovered = hovered; if (!hovered) this.pauseFoodAutoplay(); }
  onFoodTouchStart(event: TouchEvent) {
    this.foodTouchStartX = event.changedTouches[0]?.clientX ?? null;
    this.pauseFoodAutoplay();
  }
  onFoodTouchEnd(event: TouchEvent) {
    const endX = event.changedTouches[0]?.clientX;
    if (this.foodTouchStartX !== null && endX !== undefined) {
      const delta = endX - this.foodTouchStartX;
      if (Math.abs(delta) > 40) this.moveFood(delta < 0 ? 1 : -1);
    }
    this.foodTouchStartX = null;
    this.pauseFoodAutoplay();
  }
  onFoodTouchCancel() { this.foodTouchStartX = null; this.pauseFoodAutoplay(); }
  onFoodWheel(event: WheelEvent) {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
    if (!delta) return;
    event.preventDefault();
    if (Date.now() < this.foodWheelReadyAt) return;
    this.foodWheelReadyAt = Date.now() + 500;
    this.moveFood(delta > 0 ? 1 : -1);
  }

  show(imgs: string[], i: number) { this.viewer.set({ imgs, i }); this.lock(true); }
  showRoomPhoto() {
    const r = this.picked();
    if (!r) return;
    const imgs = r.imgs;
    const i = this.pi();
    this.picked.set(null);
    this.show(imgs, i);
  }
  step(d: number) { const v = this.viewer(); if (v) this.viewer.set({ imgs: v.imgs, i: (v.i + d + v.imgs.length) % v.imgs.length }); }
  closeViewer() { this.viewer.set(null); this.lock(false); }
  openFood(f: any) { this.selectedFood.set(f); this.lock(true); }
  closeFood() { this.selectedFood.set(null); this.lock(false); }
  showFoodPhoto() {
    const f = this.selectedFood();
    if (!f) return;
    const img = f.img;
    this.selectedFood.set(null);
    this.show([img], 0);
  }
  openRoom(r: any) { this.picked.set(r); this.pi.set(0); this.lock(true); }
  closeRoom() { this.picked.set(null); this.lock(false); }
  stepRoom(d: number) { const r = this.picked(); if (r) this.pi.set((this.pi() + d + r.imgs.length) % r.imgs.length); }
  lock(b: boolean) { document.body.style.overflow = b ? 'hidden' : ''; }
  url(img: string, w = 1920) { return img.startsWith('photo-') ? `https://images.unsplash.com/${img}?auto=format&fit=crop&w=${Math.max(w, 1920)}&q=85` : img; }
  @HostListener('window:keydown', ['$event']) key(e: KeyboardEvent) {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (this.viewer()) { if (e.key === 'Escape') this.closeViewer(); else if (dir) this.step(dir); }
    else if (this.picked()) { if (e.key === 'Escape') this.closeRoom(); else if (dir) this.stepRoom(dir); }
    else if (this.selectedFood() && e.key === 'Escape') this.closeFood();
    else if (this.menuOpen() && e.key === 'Escape') this.closeMenu();
  }

  setTheme(t: 'light' | 'dark') {
    this.theme.set(t);
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch {}
  }
  toggleMenu() { this.menuOpen.update(open => !open); }
  closeMenu() { this.menuOpen.set(false); }
  toggle() { this.setTheme(this.theme() === 'light' ? 'dark' : 'light'); }

  bg(img: string, g = '#0f6e8c,#f2a65a', w = 1000, pos = 'center') {
    const src = img.startsWith('photo-') ? `https://images.unsplash.com/${img}?auto=format&fit=crop&w=${Math.max(w, 1920)}&q=85` : img;
    return `url(${src}) ${pos}/cover, linear-gradient(135deg,${g})`;
  }
  wa(msg: string) { return `https://wa.me/${this.phone}?text=${encodeURIComponent(msg)}`; }
  get hello() { return this.wa(`Hi ${this.name}, I would like to know about rooms and rates.`); }
  room(r: string) { return this.wa(`Hi ${this.name}! I'm interested in the ${r}. Is it available? My dates: `); }
}

