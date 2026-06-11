import { NextResponse } from 'next/server';

const requiredFields = [
  'restaurant_id',
  'business_date',
  'revenue',
  'checks_count',
  'avg_check',
  'dish_name',
  'waiter_name',
  'discounts',
  'foodcost_percent'
];

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const filename = body.filename || 'iiko_olap_sales.csv';
  const restaurantId = body.restaurant_id || 'all';

  return NextResponse.json({
    ok: true,
    mode: 'v7_import_preview_template',
    message: `Файл ${filename} принят в preview-режиме для restaurant_id=${restaurantId}. Следующий шаг: подключить реальный CSV/Excel parser и Supabase upsert.`,
    fields: requiredFields,
    targetTables: ['daily_sales', 'dish_sales', 'waiter_sales', 'ai_reports'],
    warning: 'Не вставляй iiko ключи во frontend. Реальный импорт должен идти через server route, n8n или backend.'
  });
}
