import React from "react";
import ProductCard from "./components/ProductCard";
import CreatePostCard from "./components/CreatePostCard";
import CompletePostViewCard from "./components/CompletePostViewCard";
import { products, dummyPosts } from "./constants";

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-800  space-y-16">

      
      <section className="container mx-auto px-4 py-8">
        <h1 className="text-2xl text-white font-bold mb-6">
          Suggestion 1: Featured Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="transition-transform duration-300 hover:scale-[1.02]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

     
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          Suggestion 2: Create a Post
        </h2>

        <CreatePostCard />
      </section>

     
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl text-white font-bold mb-6">
          Suggestion 3: Post Interaction View
        </h2>

        <CompletePostViewCard post={dummyPosts[0]} />
      </section>
    </div>
  );
}

export default HomePage;
