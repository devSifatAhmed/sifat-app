import { Text } from "@shopify/polaris";
import HrLine from '../Essentials/HrLine'
export default function Card({

}){
    return(
        <s-box border="base" padding="large" borderRadius="base" inlineSize="330px">
            <s-heading>Basic plan</s-heading>
            <Text as="h1">$22<smal style={{fontSize: "13px", fontWeight: "500"}}>/m</smal></Text>
            <s-button variant="secondary" inlineSize="fill">
                <small style={{padding: "5px 0", fontSize: "14px"}}>Get Started</small>
            </s-button>
            <HrLine margin="20px 0"/>

            <s-heading>FEATURES</s-heading>
            <s-paragraph>
                Everything in our basic plan...
            </s-paragraph>

            <s-stack paddingBlockStart="small-100">
                <s-list-item>
                    <s-stack direction="inline" paddingBlockStart="small-100">
                        <s-icon type="minus-circle" color="subdued" size="base" /> 200+ Integrations
                    </s-stack>
                </s-list-item>
                <s-list-item>
                    <s-stack direction="inline" paddingBlockStart="small-100">
                        <s-icon type="minus-circle" color="subdued" size="base" /> Advanced reporting & analytics
                    </s-stack>
                </s-list-item>
                <s-list-item>
                    <s-stack direction="inline" paddingBlockStart="small-100">
                        <s-icon type="check-circle-filled" size="base" /> Up to 10+ individual users
                    </s-stack>
                </s-list-item>
                <s-list-item>
                    <s-stack direction="inline" paddingBlockStart="small-100">
                        <s-icon type="check-circle-filled" size="base" /> 20GB individual data each user
                    </s-stack>
                </s-list-item>
                <s-list-item>
                    <s-stack direction="inline" paddingBlockStart="small-100">
                        <s-icon type="check-circle-filled" size="base" /> Basic chat & email support
                    </s-stack>
                </s-list-item>
            </s-stack>
        </s-box>
    );
}