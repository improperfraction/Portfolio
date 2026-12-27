import { Element } from "react-scroll";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { BlogCardTemplate } from "../Templates/BlogCardTemplate";



function Blog() {
    return (
        <Element name="blog">
            <div>
                <div className=" bg-black min-h-screen  flex flex-col items-center">
                    <h1 className="text-white font-bold text-2xl lg:text-3xl mt-12 lg:mt-24">Blogs</h1>
                    <div class="grid lg:grid-cols-2 grid-cols-1 gap-7 mt-8 lg:mt-20">
                        <BlogCardTemplate title="My Favourite Places to Explore in Pune"
                            imageUrl={"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/23/6d/3c/img20190629124609-largejpg.jpg?w=900&h=900&s=1"} 
                            link={"/blogs/Pune-food-recommendations/"} ></BlogCardTemplate>
                        <BlogCardTemplate title="The best ODI debut of all time"
                            imageUrl={"https://qph.cf2.quoracdn.net/main-qimg-d668082748015850681489f91f0125cd-lq"}
                            link={"/blogs/best-ODI-debut/"} ></BlogCardTemplate>
                    </div>

                </div>
            </div>
        </Element>

    )
}

export default Blog;