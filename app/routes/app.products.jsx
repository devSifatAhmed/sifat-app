import { authenticate } from "../shopify.server";
import { useFetcher } from "react-router";
import { useState } from "react";

export const action = async ({request}) => {
  const { admin } = await authenticate.admin(request);
  const response = await admin.graphql(
    `#graphql
        query GetProducts {
            products(first: 20) {
            nodes{
                id
                title
                featuredImage {
                    id
                    url
                    altText
                }
                images(first: 10) {
                    nodes {
                        id
                        url
                        altText
                    }
                }
            }
        }
    }`,
  );
  const json = await response.json();
  return json.data;
}
export default function Products(){
    const data = useFetcher();

    const productsData = data.data;

    console.log(data.data);

    const getProducts = () => {
        data.submit(null, { method: "POST" });
        setIsClicked(true);
    };

    const [isClicked, setIsClicked] = useState(false);

    return(
        <s-page heading="Products">
            <s-button variant="primary" onClick={getProducts}>Select product</s-button>
            {isClicked && (
                <s-section>
                    {productsData?.products?.nodes?.map((product)=>(
                        <div key={product.id}>
                            
                        </div>
                    ))}
                </s-section>
            )}

            <s-section>
                
            </s-section>
        </s-page>
    );
}