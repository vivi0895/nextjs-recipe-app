import { connectDB } from "@/app/lib/mongodb";
import { ObjectId } from "mongodb";


// CREATE RECIPE
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { title, chef, description, category } = body;

    if (!title || !chef || !description || !category) {
      return new Response(
        JSON.stringify({ error: "All fields required" }),
        { status: 400 }
      );
    }

    const db = await connectDB();

    await db.collection("recipes").insertOne({
      title,
      chef,
      description,
      category,
      createdAt: new Date(),
    });

    return Response.json({ message: "Recipe saved ✅" });

  } catch (error) {
    console.error("POST ERROR:", error);

    return new Response(
      JSON.stringify({ error: "Save failed" }),
      { status: 500 }
    );
  }
}


// GET RECIPES
export async function GET() {
  try {
    const db = await connectDB();

    const recipes = await db
      .collection("recipes")
      .find()
      .toArray();

    const formatted = recipes.map((recipe) => ({
      ...recipe,
      _id: recipe._id.toString(),
    }));

    return Response.json(formatted);

  } catch (error) {
    console.error("GET ERROR:", error);

    return new Response(
      JSON.stringify({ error: "Fetch failed" }),
      { status: 500 }
    );
  }
}


// DELETE RECIPE
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();

    const db = await connectDB();

    await db.collection("recipes").deleteOne({
      _id: new ObjectId(id),
    });

    return Response.json({
      message: "Recipe deleted ✅",
    });

  } catch (error) {
    console.error("DELETE ERROR:", error);

    return new Response(
      JSON.stringify({ error: "Delete failed" }),
      { status: 500 }
    );
  }
}


// UPDATE RECIPE
export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const {
      id,
      title,
      chef,
      description,
      category,
    } = body;

    if (!id || !title || !chef || !description || !category) {
      return new Response(
        JSON.stringify({ error: "All fields required" }),
        { status: 400 }
      );
    }

    const db = await connectDB();

    await db.collection("recipes").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title,
          chef,
          description,
          category,
        },
      }
    );

    return Response.json({
      message: "Recipe updated ✅",
    });

  } catch (error) {
    console.error("UPDATE ERROR:", error);

    return new Response(
      JSON.stringify({ error: "Update failed" }),
      { status: 500 }
    );
  }
}