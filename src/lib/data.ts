import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { firestore } from './firebase-client'; // Assuming you have a client-side firebase initialization
import type { Product, Review, Order } from "./types";

const reviews: Review[] = [
    { id: '1', author: 'Alex D.', rating: 5, title: 'Absolutely perfect!', text: 'This case is crystal clear and feels very sturdy. The Magsafe is strong. No yellowing so far after a month.', date: '2023-10-15' },
    { id: '2', author: 'Ben S.', rating: 4, title: 'Great case, a bit pricey', text: 'Love the case, it fits perfectly on my S23 Ultra. Wish it was a little cheaper, but the quality is undeniable.', date: '2023-10-12' },
    { id: '3', author: 'Chris P.', rating: 5, title: 'Best clear case I\'ve owned', text: 'I\'ve tried many clear cases and they all yellowed. This one is different. The anti-yellowing tech actually works!', date: '2023-10-10' },
    { id: '4', author: 'Diana R.', rating: 3, title: 'Good, but...', text: 'It\'s a good case but it adds a bit more bulk than I expected. Protection is top-notch though.', date: '2023-10-09' },
    { id: '5', author: 'Eva G.', rating: 5, title: 'Worth every penny', text: 'Stunning clarity and the buttons are super clicky. The extra discount for UPI was a nice surprise!', date: '2023-10-05' },
];

// This is now just mock data, not used by the live queries.
const productsMock: Product[] = [
  {
    id: "1",
    name: "Anti-Yellow Magsafe Clear Case",
    description: "The #1 Rated Anti-Yellowing Clear Case. Ultimate Protection with a crystal clear look that lasts. Now with MagSafe compatibility for seamless accessory integration.",
    images: ["case-front", "case-back", "case-angle", "case-magsafe"],
    basePrice: 24.99,
    tags: ["case", "clear", "samsung", "iphone"],
    reviews,
    details: `
      <p><strong>Unmatched Clarity:</strong> Our advanced anti-yellowing technology ensures your case stays crystal clear for longer, showcasing the true color of your phone.</p>
      <p><strong>Military-Grade Protection:</strong> Engineered with shock-absorbent materials, this case protects your phone from drops, bumps, and scratches without adding unnecessary bulk.</p>
      <p><strong>Seamless MagSafe Experience:</strong> Perfectly aligned magnets make wireless charging faster and easier than ever before. Works flawlessly with all MagSafe accessories.</p>
      <p><strong>Responsive Buttons &amp; Precise Cutouts:</strong> Enjoy tactile feedback with our responsive button covers and easy access to all ports and speakers.</p>
    `,
    variants: [
      {
        type: 'MagSafe',
        brands: [
          {
            name: 'Samsung',
            series: [
              { name: 'Z Series', models: [{ name: 'Z Fold 5', priceModifier: 5 }, { name: 'Z Flip 5', priceModifier: 4 }] },
              { name: 'S Series', models: [{ name: 'S23 Ultra', priceModifier: 3 }, { name: 'S23+', priceModifier: 2 }, { name: 'S23', priceModifier: 1 }] }
            ]
          },
          {
            name: 'Apple',
            series: [
              { name: 'iPhone 15', models: [{ name: 'Pro Max', priceModifier: 3 }, { name: 'Pro', priceModifier: 2 }, { name: 'Plus', priceModifier: 1 }, { name: 'Standard', priceModifier: 0 }] },
              { name: 'iPhone 14', models: [{ name: 'Pro Max', priceModifier: 2 }, { name: 'Pro', priceModifier: 1 }, { name: 'Plus', priceModifier: 0 }, { name: 'Standard', priceModifier: -1 }] }
            ]
          }
        ]
      },
      {
        type: 'Non-MagSafe',
        brands: [
           {
            name: 'Samsung',
            series: [
              { name: 'Z Series', models: [{ name: 'Z Fold 5', priceModifier: 0 }, { name: 'Z Flip 5', priceModifier: -1 }] },
              { name: 'S Series', models: [{ name: 'S23 Ultra', priceModifier: -2 }, { name: 'S23+', priceModifier: -3 }, { name: 'S23', priceModifier: -4 }] }
            ]
          },
          {
            name: 'Apple',
            series: [
              { name: 'iPhone 15', models: [{ name: 'Pro Max', priceModifier: -2 }, { name: 'Pro', priceModifier: -3 }, { name: 'Plus', priceModifier: -4 }, { name: 'Standard', priceModifier: -5 }] },
              { name: 'iPhone 14', models: [{ name: 'Pro Max', priceModifier: -3 }, { name: 'Pro', priceModifier: -4 }, { name: 'Plus', priceModifier: -5 }, { name: 'Standard', priceModifier: -6 }] }
            ]
          }
        ]
      }
    ]
  }
];

const orders: Order[] = [
    {
        id: 'ORD12345',
        customer: {
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: '123-456-7890',
            address: '123 Main St',
            city: 'Anytown',
            state: 'CA',
            zip: '12345'
        },
        items: [
            { id: '1-MagSafe-S23 Ultra', productId: '1', name: 'Anti-Yellow Magsafe Clear Case', image: 'case-magsafe', variant: 'MagSafe', model: 'S23 Ultra', price: 27.99, quantity: 2 },
        ],
        total: 55.98,
        upiDiscount: 5.60,
        finalTotal: 50.38,
        status: 'Shipped',
        orderDate: '2023-10-20',
        trackingLink: 'https://example.com/track/12345'
    }
];

export async function getProducts(): Promise<Product[]> {
    const productsCol = collection(firestore, 'products');
    const productSnapshot = await getDocs(productsCol);
    const productList = productSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    return productList;
}

export async function getProductById(id: string): Promise<Product | undefined> {
    if (!id) return undefined;
    const productRef = doc(firestore, 'products', id);
    const productSnap = await getDoc(productRef);
    if (productSnap.exists()) {
        return { id: productSnap.id, ...productSnap.data() } as Product;
    } else {
        // Fallback to mock data if not found in Firestore for demonstration
        console.warn(`Product with id ${id} not found in Firestore. Falling back to mock data.`);
        return productsMock.find(p => p.id === id);
    }
}

export const getOrders = async (): Promise<Order[]> => {
    return new Promise(resolve => setTimeout(() => resolve(orders), 500));
};
