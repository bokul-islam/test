// Static mode: cart, wishlist, newsletter and checkout run locally in the
// browser from the built-in catalog, with no database required. This is the
// default so the deployed storefront works out of the box; set
// NEXT_PUBLIC_STATIC_EXPORT=false once DATABASE_URL is configured to switch
// those features over to the database-backed API routes.
export const isStaticExport =
  process.env.NEXT_PUBLIC_STATIC_EXPORT !== "false";
