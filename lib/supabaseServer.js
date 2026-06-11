import { buildDynamicSummary } from './sampleData';

export async function supabaseFetch(path, options = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('SUPABASE_URL or SUPABASE key is missing');

  const response = await fetch(`${url}${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {})
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Supabase error ${response.status}: ${text}`);
  }
  return response.json();
}

export async function getSupabaseSummary({ restaurantId = 'all' } = {}) {
  // Безопасный v6-шаблон: сначала пытаемся проверить, что таблицы доступны.
  // Полную агрегацию можно включить после загрузки реальных таблиц из iiko.
  const restaurants = await supabaseFetch('/rest/v1/restaurants?select=id,name,city,is_active&is_active=eq.true').catch(() => null);
  if (!Array.isArray(restaurants) || !restaurants.length) return null;

  // Пока возвращаем demo-compatible summary, но с реальными названиями ресторанов из Supabase.
  const demo = buildDynamicSummary({ restaurantId });
  demo.dataMode = 'supabase_connected_template';
  demo.network.restaurants = demo.network.restaurants.map((item, index) => {
    const real = restaurants[index];
    return real ? { ...item, id: real.id, name: real.name, city: real.city || item.city } : item;
  });
  return demo;
}
