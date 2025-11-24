# **App Name**: RezoniClone

## Core Features:

- Product Display and Filtering: Display products on the homepage and allow users to filter by category, brand, series, and model. Implements UI similar to the 'Anti-Yellow Magsafe Clear Case Samsung Z Series' product page on Rezoni's website. Updates the displayed price when a model is chosen.
- Product Page Variant Selection: Allow users to select variants such as MagSafe/Non-MagSafe.  The UI is identical to the product page on Rezoni's website, and changes price according to variant. Discount options are displayed (Buy 1, Buy 2, Buy 3). Auto-apply discount on cart.
- Shopping Cart: The shopping cart will remember selected products, their variants and chosen quantities. Users can view and adjust their cart before checking out. A maximum quantity limit is implemented. A 'total investment calculation' updates with product and quantities selected, with the UPI discount amount calculated and displayed separately. Implements UI similar to the cart on Rezoni's website.
- Customer Review Summary Generation: Analyzes individual customer reviews of the product, identifies common themes, and generates a summary that highlights the most relevant positive and negative points. This provides potential customers with a quick and concise understanding of the product's strengths and weaknesses using an AI tool.
- Checkout and Payment: Collect customer information (address, phone, email) on the checkout page and offer payment options (UPI, online payment).
- Order Management (Admin): The admin panel will allow the administrator to view and manage all orders, change order status (Pending, Packed, Shipped, Delivered), edit customer details, and download order invoices. Uses Firestore as a data source.
- Profit & Loss Calculator (Admin): Calculates monthly total investment, revenue, profit, and profit percentage based on the cost per product, selling price, quantity sold, and extra fees entered by the admin.

## Style Guidelines:

- Primary color: Vibrant orange (#FF8C00), evoking energy and focus.
- Background color: Off-white (#FAFAFA), providing a clean and modern base.
- Accent color: Deep black (#121212), used sparingly for text, borders and key UI elements to convey sleekness and high-quality.
- Headline font: 'Poppins', sans-serif. Note: currently only Google Fonts are supported.
- Body font: 'PT Sans', sans-serif. Note: currently only Google Fonts are supported.
- Use minimalist icons in orange to highlight product features and benefits.
- Responsive layout with a clean UI, closely mirroring Rezoni's product page design. Sticky add-to-cart button for enhanced mobile usability.
- Smooth animations for product image transitions, variant selections, and cart updates.