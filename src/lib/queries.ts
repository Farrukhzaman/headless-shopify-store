import { shopifyFetch } from './shopify'

export interface ShopifyProduct {
  id: string
  title: string
  handle: string
  description: string
  priceRange: {
    minVariantPrice: {
      amount: string
      currencyCode: string
    }
  }
  featuredImage?: {
    url: string
    altText?: string
  }
  variants: {
    edges: {
      node: {
        id: string
        title: string
        price: {
          amount: string
          currencyCode: string
        }
      }
    }[]
  }
}

interface ProductsResponse {
  products: {
    edges: {
      node: ShopifyProduct
    }[]
  }
}

interface SingleProductResponse {
  product: ShopifyProduct | null
}

export async function getAllProducts(): Promise<ShopifyProduct[]> {
  const query = `
    query GetProducts {
      products(first: 12) {
        edges {
          node {
            id
            title
            handle
            description
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            featuredImage {
              url
              altText
            }
          }
        }
      }
    }
  `

  const data = await shopifyFetch<ProductsResponse>({ query })
  return data.products.edges.map((edge) => edge.node)
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const query = `
    query GetProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        featuredImage {
          url
          altText
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
              price {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `

  const data = await shopifyFetch<SingleProductResponse>({
    query,
    variables: { handle },
  })

  return data.product
}


interface CartCreateResponse {
  cartCreate: {
    cart: {
      id: string
      checkoutUrl: string
    } | null
    userErrors: {
      field: string[]
      message: string
    }[]
  }
}

export async function createCheckout(variantId: string): Promise<string> {
  const query = `
    mutation CreateCart($variantId: ID!) {
      cartCreate(
        input: {
          lines: [{ quantity: 1, merchandiseId: $variantId }]
        }
      ) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `

  const data = await shopifyFetch<CartCreateResponse>({
    query,
    variables: { variantId },
  })

  if (data.cartCreate.userErrors.length > 0) {
    throw new Error(data.cartCreate.userErrors.at(0)?.message || 'Checkout creation failed')
  }

  if (!data.cartCreate.cart?.checkoutUrl) {
    throw new Error('Checkout URL nahi mila')
  }

  return data.cartCreate.cart.checkoutUrl
}


export interface ShopifyPage {
  id: string
  title: string
  handle: string
  body: string
}

export interface ShopifyArticle {
  id: string
  title: string
  handle: string
  excerpt?: string
  contentHtml: string
  publishedAt: string
  image?: {
    url: string
    altText?: string
  }
}

export async function getPageByHandle(handle: string): Promise<ShopifyPage | null> {
  const query = `
    query GetPage($handle: String!) {
      page(handle: $handle) {
        id
        title
        handle
        body
      }
    }
  `
  const data = await shopifyFetch<{ page: ShopifyPage | null }>({
    query,
    variables: { handle },
  })
  return data.page
}

export async function getAllArticles(): Promise<ShopifyArticle[]> {
  const query = `
    query GetArticles {
      articles(first: 10, sortKey: PUBLISHED_AT, reverse: true) {
        edges {
          node {
            id
            title
            handle
            excerpt
            contentHtml
            publishedAt
            image {
              url
              altText
            }
          }
        }
      }
    }
  `
  const data = await shopifyFetch<{
    articles: { edges: { node: ShopifyArticle }[] }
  }>({ query })

  return data.articles.edges.map((edge) => edge.node)
}


export interface MenuItem {
  id: string
  title: string
  url: string
}

export async function getMenu(handle: string): Promise<MenuItem[]> {
  const query = `
    query GetMenu($handle: String!) {
      menu(handle: $handle) {
        items {
          id
          title
          url
        }
      }
    }
  `
  const data = await shopifyFetch<{
    menu: { items: MenuItem[] } | null
  }>({
    query,
    variables: { handle },
  })

  if (!data.menu) return []

  return data.menu.items.map((item) => ({
    ...item,
    // Shopify full domain ko clean Next.js path (/about, /blog) mein badalne ke liye
    url: item.url.replace(/^https?:\/\/[^/]+/, '').replace('/pages/', '/') || '/',
  }))
}

