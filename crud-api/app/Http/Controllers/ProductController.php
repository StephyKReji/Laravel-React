<?php

namespace App\Http\Controllers;
use App\Models\Product;

use Illuminate\Http\Request;

class ProductController extends Controller
{
   public function index(){

    return response()->json(Product::all(), 200);

   }
   public function store(Request $request)
   {

        $validated = $request->validate([
        
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,gif|max:2048',
        ]);
        if ($request->hasFile('image')) {
        $imagePath = $request->file('image')->store('products', 'public'); 
        $validated['image'] = $imagePath; 
    }
        $product = Product::create($validated);
        return response()->json($product, 201);
   }

   public function list($id)
   {
       $product =Product::find($id);

       if(!$product){
          return  response()->json(['message'=>'Product not found'],400);
       }
        return response()->json($product, 200);
   }
   public function update(Request $request,$id)
   {
    $product =Product::find($id);

       if(!$product){
          return  response()->json(['message'=>'Product not found'],400);
       }
       $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric|min:0',
        ]);

        $product->update($validated);
        return response()->json($product, 200);
    }
    public function delete($id)
    {
         $product = Product::find($id);

        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $product->delete();
        return response()->json(['message' => 'Product deleted'], 200);

    }
}
