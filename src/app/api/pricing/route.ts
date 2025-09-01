import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const REGULAR_PRICE = 125.00;
    const SALE_PRICE = 93.75;
    const IS_SALE_ACTIVE = process.env.LABOR_DAY_SALE === 'true';

    return NextResponse.json({
      regularPrice: REGULAR_PRICE,
      salePrice: SALE_PRICE,
      isSaleActive: IS_SALE_ACTIVE,
      currentPrice: IS_SALE_ACTIVE ? SALE_PRICE : REGULAR_PRICE
    });
  } catch (error) {
    console.error('Error in pricing API:', error);
    return NextResponse.json(
      { error: 'Failed to get pricing information' },
      { status: 500 }
    );
  }
}