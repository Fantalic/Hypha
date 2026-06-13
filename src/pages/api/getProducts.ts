// src/pages/api/clicked.ts
import type { APIRoute } from 'astro';
// import Product from '../components/Product.astro';

const randomProducts = generateRandomProducts(1000);
export const GET: APIRoute = async (_) => {
    // You can process any data sent in the request here if needed

    const   products = randomProducts

    // Render the Astro component with props
    // const html = await Product.render(props);

    // Return a response with HTML content
    console.log("randomProducts", randomProducts)
    return new Response(
        JSON.stringify({data:randomProducts}),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
};



