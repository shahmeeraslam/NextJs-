import {  post } from "@/app/data/post";
import Layout from "@/app/navigation";

export default async function Post({ params }){
    const { id } =  await params;
   const posts = post.find((post) =>
      post.id === id);
    
if(!posts){
    <h2>
        error
    </h2>;
}

    return (
<Layout>

        <main className="flex flex-col">
            <ul className="flex flex-col gap-5 p-4">
                <li>id : {posts.id}</li>
                <li> name : {posts.name}</li>
                <li>title : {posts.title}</li>
                <li></li>
            </ul>
                  </main>
</Layout>

    );

}