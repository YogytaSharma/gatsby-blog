import React from "react";
import { graphql } from "gatsby";
import { MDXProvider } from "@mdx-js/react";
import { MDXRenderer } from "gatsby-plugin-mdx";
import Layout from "../components/layout";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const shortcodes = {};

const BlogPost = ({ data }) => {
  const post = data.mdx;
  const image = getImage(post.frontmatter.featuredImage);

  return (
    <Layout>
      <article>
        <h1>{post.frontmatter.title}</h1>
        <p>Posted on {post.frontmatter.date} by {post.frontmatter.author}</p>
        {image && (
          <GatsbyImage
            image={image}
            alt={post.frontmatter.title}
            style={{ marginBottom: "2rem" }}
          />
        )}
        <div>
          Tags:{" "}
          {post.frontmatter.tags.map((tag, index) => (
            <span key={index} style={{ 
              backgroundColor: "#f0f0f0", 
              padding: "0.2rem 0.5rem", 
              borderRadius: "4px", 
              marginRight: "0.5rem",
              fontSize: "0.8rem"
            }}>
              {tag}
            </span>
          ))}
        </div>
        <MDXProvider components={shortcodes}>
          <MDXRenderer>{post.body}</MDXRenderer>
        </MDXProvider>
      </article>
    </Layout>
  );
};

export const query = graphql`
  query($id: String!) {
    mdx(id: { eq: $id }) {
      body
      frontmatter {
        title
        author
        date(formatString: "MMMM DD, YYYY")
        tags
        featuredImage {
          childImageSharp {
            gatsbyImageData(width: 800)
          }
        }
      }
    }
  }
`;

export default BlogPost;