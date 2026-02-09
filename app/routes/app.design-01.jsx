import {Text} from '@shopify/polaris'
export default function Design01(){
    return(
        <s-page>
            <s-stack paddingBlock="small-100">
                <Text as='h2'>Age Verification Popup</Text>
            </s-stack>

            {/* first banner start */}
            <s-banner heading='Hello' tone='info' dismissible>
                <s-paragraph>
                    We’d love to know how things are going! Every bit of feedback helps us fine-tune the experience for merchants like you. Thanks for taking a moment to share your thoughts!
                </s-paragraph>
                <s-stack paddingBlockStart='base' direction='inline' columnGap='small'>
                    <s-button icon='thumbs-up'>Loving it</s-button>
                    <s-button icon='thumbs-down'>Needs some tweaks</s-button>
                </s-stack>

            </s-banner>
            {/* first banner end */}

            <s-section>
                <s-stack direction='inline' alignItems='center' justifyContent='space-between'>
                    <s-heading>Setup Guide</s-heading>
                    <s-button icon='x' variant='tertiary'></s-button>
                </s-stack>
                <s-paragraph>Get started with the app in just a few simple steps!</s-paragraph>
                <s-stack direction='inline' border='base' borderRadius='small' inlineSize='120px' justifyContent='center'>
                    0 / 2 completed
                </s-stack>
            </s-section>

        </s-page>
    );
}