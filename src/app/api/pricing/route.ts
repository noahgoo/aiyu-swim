import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const REGULAR_PRICE = 125.00;
    const SALE_PRICE = 93.75;
    const END_OF_SEASON_PRICE = 100.00;
    const IS_SALE_ACTIVE = process.env.LABOR_DAY_SALE === 'true';
    const IS_END_OF_SEASON_SALE = false; // Set to true to activate end of season sale

    return NextResponse.json({
      regularPrice: REGULAR_PRICE,
      salePrice: SALE_PRICE,
      endOfSeasonPrice: END_OF_SEASON_PRICE,
      isSaleActive: IS_SALE_ACTIVE,
      isEndOfSeasonSale: IS_END_OF_SEASON_SALE,
      currentPrice: IS_END_OF_SEASON_SALE ? END_OF_SEASON_PRICE : (IS_SALE_ACTIVE ? SALE_PRICE : REGULAR_PRICE)
    });
  } catch (error) {
    console.error('Error in pricing API:', error);
    return NextResponse.json(
      { error: 'Failed to get pricing information' },
      { status: 500 }
    );
  }
}