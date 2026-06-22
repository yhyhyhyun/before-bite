const SUPABASE_URL = "https://tbykbadjbgadcaxstwao.supabase.co";
const SUPABASE_KEY = "sb_publishable_CIvqFVtcMxWVXRQUZcpNyw_-mhe-GZD";

const seedFoods = [
  {
    id: 1,
    name: "후라이드 치킨",
    aliases: ["치킨", "후라이드", "치느님", "닭튀김"],
    category: "치킨 계열",
    serving: "1마리",
    kcalMin: 1800,
    kcalMax: 2300,
    carbs: 80,
    protein: 130,
    fat: 120,
    risk: "high",
    substitutes: [11, 12, 13],
  },
  {
    id: 2,
    name: "양념치킨",
    aliases: ["양념 치킨", "양치", "치킨"],
    category: "치킨 계열",
    serving: "1마리",
    kcalMin: 2000,
    kcalMax: 2600,
    carbs: 130,
    protein: 120,
    fat: 130,
    risk: "high",
    substitutes: [11, 12, 14],
  },
  {
    id: 3,
    name: "떡볶이",
    aliases: ["떡보끼", "분식", "엽떡", "떡볶"],
    category: "떡볶이/분식 계열",
    serving: "1인분",
    kcalMin: 450,
    kcalMax: 700,
    carbs: 105,
    protein: 10,
    fat: 12,
    risk: "high",
    substitutes: [15, 16, 17],
  },
  {
    id: 4,
    name: "로제떡볶이",
    aliases: ["로제 떡볶이", "로제", "엽떡 로제"],
    category: "떡볶이/분식 계열",
    serving: "1인분",
    kcalMin: 750,
    kcalMax: 1050,
    carbs: 115,
    protein: 18,
    fat: 38,
    risk: "high",
    substitutes: [15, 16, 17],
  },
  {
    id: 5,
    name: "마라탕",
    aliases: ["마라", "마라 탕", "중국당면"],
    category: "라면/면류 계열",
    serving: "1그릇",
    kcalMin: 700,
    kcalMax: 1200,
    carbs: 90,
    protein: 32,
    fat: 45,
    risk: "high",
    substitutes: [18, 19, 20],
  },
  {
    id: 6,
    name: "컵라면",
    aliases: ["컵 라면", "라면", "컵면", "사발면"],
    category: "라면/면류 계열",
    serving: "1개",
    kcalMin: 350,
    kcalMax: 550,
    carbs: 70,
    protein: 10,
    fat: 15,
    risk: "medium",
    substitutes: [18, 21, 22],
  },
  {
    id: 7,
    name: "피자",
    aliases: ["피자 한판", "페퍼로니", "치즈피자"],
    category: "피자/햄버거 계열",
    serving: "2조각",
    kcalMin: 550,
    kcalMax: 850,
    carbs: 80,
    protein: 28,
    fat: 32,
    risk: "high",
    substitutes: [23, 17, 12],
  },
  {
    id: 8,
    name: "햄버거 세트",
    aliases: ["버거", "햄버거", "감튀", "버거세트"],
    category: "피자/햄버거 계열",
    serving: "1세트",
    kcalMin: 850,
    kcalMax: 1250,
    carbs: 120,
    protein: 35,
    fat: 45,
    risk: "high",
    substitutes: [24, 17, 12],
  },
  {
    id: 9,
    name: "빙수",
    aliases: ["설빙", "인절미빙수", "팥빙수"],
    category: "빙수/디저트 계열",
    serving: "1그릇",
    kcalMin: 700,
    kcalMax: 1100,
    carbs: 145,
    protein: 18,
    fat: 28,
    risk: "high",
    substitutes: [25, 26, 27],
  },
  {
    id: 10,
    name: "편의점 과자",
    aliases: ["과자", "감자칩", "스낵", "편의점 간식"],
    category: "편의점 간식 계열",
    serving: "1봉",
    kcalMin: 420,
    kcalMax: 650,
    carbs: 62,
    protein: 6,
    fat: 30,
    risk: "medium",
    substitutes: [28, 29, 30],
  },
  {
    id: 11,
    name: "구운치킨",
    aliases: ["오븐치킨", "굽네"],
    category: "치킨 계열",
    serving: "반마리",
    kcalMin: 650,
    kcalMax: 900,
    carbs: 15,
    protein: 70,
    fat: 38,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 12,
    name: "닭가슴살랩",
    aliases: ["치킨랩", "샐러드랩"],
    category: "대체식",
    serving: "1개",
    kcalMin: 320,
    kcalMax: 420,
    carbs: 38,
    protein: 28,
    fat: 9,
    risk: "low",
    substitutes: [],
  },
  {
    id: 13,
    name: "포케 닭가슴살",
    aliases: ["포케", "닭가슴살 포케"],
    category: "대체식",
    serving: "1그릇",
    kcalMin: 450,
    kcalMax: 600,
    carbs: 55,
    protein: 34,
    fat: 14,
    risk: "low",
    substitutes: [],
  },
  {
    id: 14,
    name: "닭강정 소량 + 샐러드",
    aliases: ["닭강정 샐러드"],
    category: "대체식",
    serving: "1접시",
    kcalMin: 420,
    kcalMax: 520,
    carbs: 48,
    protein: 25,
    fat: 16,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 15,
    name: "컵누들 + 계란",
    aliases: ["컵누들", "계란 컵누들"],
    category: "대체식",
    serving: "1세트",
    kcalMin: 220,
    kcalMax: 310,
    carbs: 25,
    protein: 14,
    fat: 8,
    risk: "low",
    substitutes: [],
  },
  {
    id: 16,
    name: "곤약떡볶이",
    aliases: ["곤약 떡볶이"],
    category: "대체식",
    serving: "1인분",
    kcalMin: 200,
    kcalMax: 320,
    carbs: 42,
    protein: 8,
    fat: 5,
    risk: "low",
    substitutes: [],
  },
  {
    id: 17,
    name: "샐러드랩",
    aliases: ["샐러드 랩"],
    category: "대체식",
    serving: "1개",
    kcalMin: 280,
    kcalMax: 380,
    carbs: 35,
    protein: 20,
    fat: 10,
    risk: "low",
    substitutes: [],
  },
  {
    id: 18,
    name: "컵누들",
    aliases: ["저칼로리 컵라면"],
    category: "대체식",
    serving: "1개",
    kcalMin: 120,
    kcalMax: 170,
    carbs: 25,
    protein: 4,
    fat: 1,
    risk: "low",
    substitutes: [],
  },
  {
    id: 19,
    name: "야채/두부 위주 마라탕",
    aliases: ["저칼로리 마라탕"],
    category: "대체식",
    serving: "1그릇",
    kcalMin: 420,
    kcalMax: 620,
    carbs: 45,
    protein: 32,
    fat: 22,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 20,
    name: "샤브샤브",
    aliases: ["샤브", "야채 샤브"],
    category: "대체식",
    serving: "1인분",
    kcalMin: 450,
    kcalMax: 650,
    carbs: 40,
    protein: 38,
    fat: 18,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 21,
    name: "라면 반개 + 계란",
    aliases: ["반개 라면"],
    category: "대체식",
    serving: "1그릇",
    kcalMin: 260,
    kcalMax: 360,
    carbs: 40,
    protein: 14,
    fat: 9,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 22,
    name: "닭가슴살 샐러드",
    aliases: ["샐러드", "닭샐러드"],
    category: "대체식",
    serving: "1팩",
    kcalMin: 220,
    kcalMax: 350,
    carbs: 18,
    protein: 30,
    fat: 8,
    risk: "low",
    substitutes: [],
  },
  {
    id: 23,
    name: "또띠아피자",
    aliases: ["또띠아 피자"],
    category: "대체식",
    serving: "1판",
    kcalMin: 320,
    kcalMax: 460,
    carbs: 42,
    protein: 22,
    fat: 12,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 24,
    name: "단품 버거",
    aliases: ["버거 단품"],
    category: "대체식",
    serving: "1개",
    kcalMin: 430,
    kcalMax: 620,
    carbs: 55,
    protein: 25,
    fat: 18,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 25,
    name: "그릭요거트볼",
    aliases: ["그릭요거트", "요거트볼"],
    category: "대체식",
    serving: "1그릇",
    kcalMin: 230,
    kcalMax: 360,
    carbs: 32,
    protein: 18,
    fat: 8,
    risk: "low",
    substitutes: [],
  },
  {
    id: 26,
    name: "과일컵",
    aliases: ["과일 컵", "과일"],
    category: "대체식",
    serving: "1컵",
    kcalMin: 100,
    kcalMax: 180,
    carbs: 35,
    protein: 2,
    fat: 1,
    risk: "low",
    substitutes: [],
  },
  {
    id: 27,
    name: "프로틴 아이스크림",
    aliases: ["단백질 아이스크림"],
    category: "대체식",
    serving: "1개",
    kcalMin: 160,
    kcalMax: 240,
    carbs: 18,
    protein: 15,
    fat: 7,
    risk: "low",
    substitutes: [],
  },
  {
    id: 28,
    name: "구운아몬드 소포장",
    aliases: ["아몬드", "견과류"],
    category: "대체식",
    serving: "1봉",
    kcalMin: 150,
    kcalMax: 210,
    carbs: 7,
    protein: 6,
    fat: 16,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 29,
    name: "프로틴바",
    aliases: ["단백질바"],
    category: "대체식",
    serving: "1개",
    kcalMin: 180,
    kcalMax: 260,
    carbs: 22,
    protein: 18,
    fat: 7,
    risk: "medium",
    substitutes: [],
  },
  {
    id: 30,
    name: "삶은계란 + 무가당 두유",
    aliases: ["계란 두유", "삶은계란"],
    category: "대체식",
    serving: "1세트",
    kcalMin: 210,
    kcalMax: 290,
    carbs: 12,
    protein: 20,
    fat: 10,
    risk: "low",
    substitutes: [],
  },
];

let foods = [...seedFoods];

const exerciseMet = {
  walking: { label: "걷기", met: 3.5 },
  running: { label: "러닝", met: 8.3 },
  stairs: { label: "계단오르기", met: 8.8 },
};

const popularFoodIds = [1, 3, 4, 5, 6, 7, 8, 9, 10];
const photoCandidateIds = [3, 4, 5, 7, 8];

let currentFood = null;
let lastResults = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

async function fetchSupabaseTable(tableName, query = "select=*") {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${tableName}?${query}`, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`${tableName} load failed: ${message}`);
  }

  return response.json();
}

async function upsertSearchMiss(rawQuery) {
  const normalizedQuery = normalize(rawQuery);
  if (!normalizedQuery) return;

  try {
    const existingRows = await fetchSupabaseTable(
      "search_miss_logs",
      `select=id,count&normalized_query=eq.${encodeURIComponent(normalizedQuery)}&limit=1`
    );

    const existing = existingRows[0];
    const method = existing ? "PATCH" : "POST";
    const url = existing
      ? `${SUPABASE_URL}/rest/v1/search_miss_logs?id=eq.${existing.id}`
      : `${SUPABASE_URL}/rest/v1/search_miss_logs`;
    const body = existing
      ? {
          count: existing.count + 1,
          raw_query: rawQuery,
          last_searched_at: new Date().toISOString(),
        }
      : {
          raw_query: rawQuery,
          normalized_query: normalizedQuery,
          count: 1,
          status: "pending",
        };

    const response = await fetch(url, {
      method,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.warn("search miss save failed", await response.text());
    }
  } catch (error) {
    console.warn("search miss save failed", error);
  }
}

function getAnonymousUserId() {
  const storageKey = "beforeBite.anonymousUserId";
  const saved = localStorage.getItem(storageKey);
  if (saved) return saved;

  const generated =
    crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : `anon-${Date.now()}-${Math.random().toString(16).slice(2)}`;

  localStorage.setItem(storageKey, generated);
  return generated;
}

async function insertUserLog(food, inputType = "search") {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/user_logs`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        anonymous_user_id: getAnonymousUserId(),
        food_id: food.id,
        input_type: inputType,
        query_text: $("#searchInput").value.trim() || null,
      }),
    });

    if (!response.ok) {
      console.warn("user log save failed", await response.text());
    }
  } catch (error) {
    console.warn("user log save failed", error);
  }
}

async function loadFoodsFromSupabase() {
  try {
    const [foodRows, categoryRows, aliasRows, substituteRows] = await Promise.all([
      fetchSupabaseTable("foods", "select=*&is_active=eq.true&order=id.asc"),
      fetchSupabaseTable("food_categories", "select=*&order=id.asc"),
      fetchSupabaseTable("food_aliases", "select=*&order=id.asc"),
      fetchSupabaseTable("substitute_foods", "select=*&order=priority.asc"),
    ]);

    const categoriesById = new Map(categoryRows.map((category) => [category.id, category.name]));
    const aliasesByFoodId = new Map();
    const substitutesByFoodId = new Map();

    aliasRows.forEach((alias) => {
      const current = aliasesByFoodId.get(alias.food_id) || [];
      current.push(alias.alias, alias.normalized_alias);
      aliasesByFoodId.set(alias.food_id, current);
    });

    substituteRows.forEach((substitute) => {
      const current = substitutesByFoodId.get(substitute.original_food_id) || [];
      current.push(substitute.substitute_food_id);
      substitutesByFoodId.set(substitute.original_food_id, current);
    });

    foods = foodRows.map((food) => ({
      id: food.id,
      name: food.name,
      aliases: [...new Set(aliasesByFoodId.get(food.id) || [])],
      category: categoriesById.get(food.category_id) || "기타",
      serving: food.serving_label,
      kcalMin: food.kcal_min,
      kcalMax: food.kcal_max,
      carbs: Number(food.carbs_g || 0),
      protein: Number(food.protein_g || 0),
      fat: Number(food.fat_g || 0),
      risk: food.risk_level || "medium",
      substitutes: substitutesByFoodId.get(food.id) || [],
    }));

    if (foods.length === 0) {
      foods = [...seedFoods];
      return "fallback";
    }

    return "supabase";
  } catch (error) {
    console.warn(error);
    foods = [...seedFoods];
    return "fallback";
  }
}

function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^\w가-힣]/g, "");
}

function getWeight() {
  const saved = Number(localStorage.getItem("beforeBite.weightKg"));
  return Number.isFinite(saved) && saved > 0 ? saved : 60;
}

function setView(viewName) {
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#${viewName}View`).classList.add("active");

  $$(".tab-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });

  if (viewName === "history") renderHistory();
  if (viewName === "settings") renderSettings();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function riskLabel(risk) {
  if (risk === "high") return "주의";
  if (risk === "medium") return "보통";
  return "가벼움";
}

function renderFoodCard(food, onClick) {
  const button = document.createElement("button");
  button.className = "food-card";
  button.type = "button";
  button.innerHTML = `
    <div class="food-card-header">
      <div>
        <h3>${food.name}</h3>
        <p>${food.serving} · ${food.kcalMin.toLocaleString()}~${food.kcalMax.toLocaleString()} kcal</p>
      </div>
      <span class="tag ${food.risk}">${riskLabel(food.risk)}</span>
    </div>
  `;
  button.addEventListener("click", () => onClick(food));
  return button;
}

function searchFoods(query) {
  const normalized = normalize(query);
  if (!normalized) return [];

  const scored = foods
    .map((food) => {
      const names = [food.name, food.category, ...food.aliases].map(normalize);
      let score = 0;

      if (normalize(food.name) === normalized) score += 100;
      if (names.includes(normalized)) score += 80;
      if (names.some((name) => name.includes(normalized))) score += 45;

      return { food, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.food);
}

function renderResults(results, metaText, options = {}) {
  const list = $("#resultsList");
  list.innerHTML = "";
  $("#resultMeta").textContent = metaText;

  if (options.idle) {
    list.innerHTML = `<div class="empty-state">먹기 전에 고민되는 음식을 검색하거나 인기 음식을 눌러보세요.</div>`;
    return;
  }

  if (results.length === 0) {
    list.innerHTML = `<div class="empty-state">결과가 없어요. 치킨, 떡볶이, 라면처럼 넓은 이름으로 다시 검색해보세요.</div>`;
    return;
  }

  results.forEach((food) => {
    list.appendChild(renderFoodCard(food, openFoodDetail));
  });
}

function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const remain = minutes % 60;

  if (hours === 0) return `${remain}분`;
  if (remain === 0) return `${hours}시간`;
  return `${hours}시간 ${remain}분`;
}

function calculateExerciseMinutes(kcal, weightKg, met) {
  return Math.round((kcal / (met * weightKg)) * 60);
}

function exerciseSummary(kcal) {
  const weight = getWeight();
  return Object.entries(exerciseMet).map(([key, value]) => ({
    key,
    label: value.label,
    minutes: calculateExerciseMinutes(kcal, weight, value.met),
  }));
}

function saveHistory(food) {
  const history = JSON.parse(localStorage.getItem("beforeBite.history") || "[]");
  const next = [
    {
      foodId: food.id,
      name: food.name,
      kcal: foodAverage(food),
      viewedAt: new Date().toISOString(),
    },
    ...history.filter((item) => item.foodId !== food.id),
  ].slice(0, 20);

  localStorage.setItem("beforeBite.history", JSON.stringify(next));
}

function foodAverage(food) {
  return Math.round((food.kcalMin + food.kcalMax) / 2);
}

function openFoodDetail(food) {
  currentFood = food;
  saveHistory(food);
  insertUserLog(food);

  const averageKcal = foodAverage(food);
  const exercises = exerciseSummary(averageKcal);
  const weight = getWeight();

  $("#foodDetail").innerHTML = `
    <section class="detail-hero">
      <p class="eyebrow">${food.category} · ${food.serving}</p>
      <h2>${food.name}</h2>
      <p>예상 칼로리 범위</p>
      <div class="kcal-number">${food.kcalMin.toLocaleString()}~${food.kcalMax.toLocaleString()} kcal</div>
    </section>

    <section class="detail-card">
      <h3>탄단지 요약</h3>
      <div class="macro-grid">
        <div class="macro-item"><strong>${food.carbs}g</strong><span>탄수화물</span></div>
        <div class="macro-item"><strong>${food.protein}g</strong><span>단백질</span></div>
        <div class="macro-item"><strong>${food.fat}g</strong><span>지방</span></div>
      </div>
    </section>

    <section class="detail-card">
      <h3>${weight}kg 기준, 태우려면</h3>
      ${exercises
        .map(
          (item) => `
            <div class="exercise-row">
              <span>${item.label}</span>
              <strong>${formatMinutes(item.minutes)}</strong>
            </div>
          `
        )
        .join("")}
    </section>

    <button class="primary-button" id="showSubstitutesButton" type="button">덜 망하는 대체 메뉴 보기</button>
    <aside class="native-ad">결과 확인 후 네이티브 광고 영역</aside>
  `;

  $("#showSubstitutesButton").addEventListener("click", () => openSubstitutes(food));
  setView("detail");
}

function openSubstitutes(food) {
  currentFood = food;
  const substitutes = food.substitutes
    .map((id) => foods.find((item) => item.id === id))
    .filter(Boolean);
  const originalAverage = foodAverage(food);

  $("#substituteDetail").innerHTML = `
    <section class="detail-card">
      <h3>${food.name} 대신 이건 어때요?</h3>
      <p class="helper-text">AI 문장 생성이 아니라 카테고리 기반 DB 추천입니다.</p>
    </section>
    <div class="list-stack">
      ${substitutes
        .map((item) => {
          const saving = Math.max(0, originalAverage - foodAverage(item));
          return `
            <button class="food-card substitute-item" type="button" data-food-id="${item.id}">
              <div class="food-card-header">
                <div>
                  <h3>${item.name}</h3>
                  <p>${item.kcalMin.toLocaleString()}~${item.kcalMax.toLocaleString()} kcal · 약 ${saving.toLocaleString()} kcal 절감</p>
                </div>
                <span class="tag ${item.risk}">${riskLabel(item.risk)}</span>
              </div>
            </button>
          `;
        })
        .join("")}
    </div>
    <aside class="native-ad">대체 추천 하단 네이티브 광고 영역</aside>
  `;

  $$(".substitute-item").forEach((button) => {
    button.addEventListener("click", () => {
      const foodId = Number(button.dataset.foodId);
      const selected = foods.find((item) => item.id === foodId);
      if (selected) openFoodDetail(selected);
    });
  });

  setView("substitute");
}

function renderPopularChips() {
  const wrapper = $("#popularChips");
  wrapper.innerHTML = "";

  popularFoodIds.forEach((id) => {
    const food = foods.find((item) => item.id === id);
    if (!food) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = food.name;
    button.addEventListener("click", () => openFoodDetail(food));
    wrapper.appendChild(button);
  });
}

function renderHistory() {
  const list = $("#historyList");
  const history = JSON.parse(localStorage.getItem("beforeBite.history") || "[]");
  list.innerHTML = "";

  if (history.length === 0) {
    list.innerHTML = `<div class="empty-state">아직 확인한 음식이 없어요.</div>`;
    return;
  }

  history.forEach((item) => {
    const food = foods.find((candidate) => candidate.id === item.foodId);
    if (!food) return;
    list.appendChild(renderFoodCard(food, openFoodDetail));
  });
}

function renderSettings() {
  $("#weightInput").value = getWeight();
}

function renderPhotoCandidates() {
  const list = $("#candidateList");
  list.innerHTML = "";

  photoCandidateIds
    .map((id) => foods.find((item) => item.id === id))
    .filter(Boolean)
    .forEach((food) => list.appendChild(renderFoodCard(food, openFoodDetail)));
}

async function boot() {
  const dataSource = await loadFoodsFromSupabase();
  renderPopularChips();
  renderResults([], dataSource === "supabase" ? "Supabase DB 연결됨" : "샘플 데이터 사용 중", {
    idle: true,
  });
  renderSettings();

  $("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = $("#searchInput").value;
    lastResults = searchFoods(query);
    renderResults(lastResults, `${lastResults.length}개 결과`);
    if (lastResults.length === 0) {
      upsertSearchMiss(query);
    }
    setView("home");
  });

  $("#randomButton").addEventListener("click", () => {
    lastResults = popularFoodIds.map((id) => foods.find((item) => item.id === id));
    renderResults(lastResults, "인기 음식");
    setView("home");
  });

  $("#photoButton").addEventListener("click", () => {
    renderPhotoCandidates();
    setView("photo");
  });

  $("#photoInput").addEventListener("change", (event) => {
    const file = event.target.files[0];
    const preview = $("#photoPreview");
    if (!file) return;

    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
    renderPhotoCandidates();
  });

  $("#saveWeightButton").addEventListener("click", () => {
    const value = Number($("#weightInput").value);
    const message = $("#settingsMessage");
    if (!Number.isFinite(value) || value < 30 || value > 180) {
      message.textContent = "체중은 30~180kg 사이로 입력해주세요.";
      return;
    }

    localStorage.setItem("beforeBite.weightKg", String(value));
    message.textContent = `${value}kg 기준으로 저장했어요.`;
  });

  $("#settingsButton").addEventListener("click", () => setView("settings"));
  $("#detailBackButton").addEventListener("click", () => setView("home"));
  $("#subBackButton").addEventListener("click", () => setView("detail"));
  $("#photoBackButton").addEventListener("click", () => setView("home"));

  $$(".tab-button").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
}

boot();
