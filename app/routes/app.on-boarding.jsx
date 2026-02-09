import {InlineStack, Text} from '@shopify/polaris'
import { useState } from 'react';
export default function OnBoarding (){
    const [isOpen, setIsOpen] = useState({
        isOpenParent: true ,
        isOpen1: true,
        isOpen2: false,
        isOpen3: false,
        isOpen4: false,
        isEnabledApp: false,
        isEnabledExe: false,
    });


    
    return(
        <s-page heading="On Boarding">
            <s-stack padding="base"></s-stack>
            {isOpen.isOpenParent &&(
                <>
                    {isOpen.isOpen1 &&(
                        <s-stack padding="large" border="base" borderRadius="base" background="subdued" direction='inline' gap='large' justifyContent='space-between' >
                            <s-box inlineSize="35%">
                                <s-image src="/welcome-toastibar-image.webp"></s-image>
                            </s-box>

                            <s-box inlineSize='60%'>
                                <s-stack direction='inline' justifyContent='space-between' inlineSize='100%' alignItems='start'>
                                    <Text as="h2">Welcome to ToastiBar!</Text>
                                    <s-button variant='tertiary' icon='x' onClick={()=>{setIsOpen((pre)=>({...pre,isOpenParent: false}))}}></s-button>
                                </s-stack>
                                <s-paragraph>
                                    Let’s build trust and boost your store’s sales with engaging popups!
                                </s-paragraph>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-unordered-list>
                                    <s-list-item><strong>Live Sales Notifications:</strong> Instantly show recent purchases to create a sense of urgency and build credibility.</s-list-item>
                                    <s-list-item><strong>Add-to-Cart Popups:</strong> Highlight popular products being added to carts, creating excitement and FOMO.</s-list-item>
                                    <s-list-item><strong>Low Stock Alerts:</strong> Let customers know when products are running out to encourage quicker decisions.</s-list-item>
                                    <s-list-item><strong>Customizable Designs:</strong> Match your store's style with easy-to-customize popup templates.</s-list-item>
                                </s-unordered-list>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-paragraph>Setup is super simple — in under 2 minutes, you’ll be ready to enhance customer trust and increase sales!</s-paragraph>
                            </s-box>
                            <s-stack direction='inline' justifyContent='end' inlineSize='100%'>
                                <s-button variant='primary' onClick={()=>{setIsOpen((pre)=>({...pre,isOpen1:false, isOpen2: true}))}}>Start Setup</s-button>
                            </s-stack>
                        </s-stack>
                    )}
                    {isOpen.isOpen2 &&(
                        <s-stack padding="large" border="base" borderRadius="base" background="subdued" direction='inline' gap='large' justifyContent='space-between' >
                            <s-box inlineSize="35%">
                                <s-image src="/onboarding-toastibar.webp"></s-image>
                            </s-box>

                            <s-box inlineSize='60%'>
                                <s-stack direction='inline' justifyContent='space-between' inlineSize='100%' alignItems='start'>
                                    <Text as="h2">Enable ToastiBar App</Text>
                                    <s-button variant='tertiary' icon='x' onClick={()=>{setIsOpen((pre)=>({...pre,isOpenParent: false}))}}></s-button>
                                </s-stack>
                                <s-paragraph>
                                    Enable the ToastiBar app to unlock its full potential and start building trust and driving sales today!
                                </s-paragraph>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-unordered-list>
                                    <s-list-item>Boost credibility with real-time sales notifications.</s-list-item>
                                    <s-list-item>Create urgency with low-stock and add-to-cart alerts.</s-list-item>
                                    <s-list-item>Engage customers with beautifully designed, customizable popups.</s-list-item>
                                    <s-list-item>Encourage faster purchases and higher conversions.</s-list-item>
                                </s-unordered-list>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-paragraph>Take the first step toward showcasing your store's activity and turning visitors into happy customers!</s-paragraph>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-button variant={isOpen.isEnabledApp? 'secondary' : 'primary'} onClick={()=>{
                                    if(isOpen.isEnabledApp){
                                        setIsOpen((pre)=>({...pre, isEnabledApp: false}));
                                    }else{
                                        setIsOpen((pre)=>({...pre, isEnabledApp: true}));
                                    }
                                }}>{isOpen.isEnabledApp? 'Enabled' : 'Enable Now'}</s-button>
                            </s-box>
                            <s-stack direction='inline' justifyContent='space-between' inlineSize='100%'>
                                <s-button variant='secondary' onClick={()=>{setIsOpen((pre)=>({...pre,isOpen1:true, isOpen2: false}))}}>Back</s-button>
                                {isOpen.isEnabledApp? 
                                    <s-stack direction='inline' alignItems='center' gap='base'>
                                        <s-box>
                                            <s-button variant='primary' onClick={()=>{setIsOpen((pre)=>({...pre,isOpen2:false, isOpen3: true}))}}>Continue</s-button>
                                        </s-box>
                                    </s-stack>
                                :
                                    <s-stack direction='inline' alignItems='center' gap='base'>
                                        <s-box>
                                            <s-link onClick={()=>{setIsOpen((pre)=>({...pre,isOpen2:false, isOpen3: true}))}}>Skip</s-link>
                                        </s-box>
                                        <s-box>
                                            <s-button variant='primary' disabled>Continue</s-button>
                                        </s-box>
                                    </s-stack>
                                }
                            </s-stack>
                        </s-stack>
                    )}
                    {isOpen.isOpen3 &&(
                        <s-stack padding="large" border="base" borderRadius="base" background="subdued" direction='inline' gap='large' justifyContent='space-between' >
                            <s-box inlineSize="35%">
                                <s-image src="/onboarding-enable-app-embed.webp"></s-image>
                            </s-box>

                            <s-box inlineSize='60%'>
                                <s-stack direction='inline' justifyContent='space-between' inlineSize='100%' alignItems='start'>
                                    <Text as="h2">Enable app embed</Text>
                                    <s-button variant='tertiary' icon='x' onClick={()=>{setIsOpen((pre)=>({...pre,isOpenParent: false}))}}></s-button>
                                </s-stack>
                                <s-paragraph>
                                    App embed is required to display the ToastiBar app's popups seamlessly across your store pages.
                                </s-paragraph>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-unordered-list>
                                    <s-list-item>Click the button below to open a new window.</s-list-item>
                                    <s-list-item>Ensure the ToastiBar block is enabled.</s-list-item>
                                    <s-list-item>Click Save, return here, and click Continue.</s-list-item>
                                </s-unordered-list>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-paragraph>Enable app embed to showcase real-time store activity and build trust with your customers effortlessly!</s-paragraph>
                                <s-stack paddingBlockStart='small'></s-stack>
                                <s-button variant={isOpen.isEnabledExe? 'secondary' : 'primary'} onClick={()=>{
                                    if(isOpen.isEnabledExe){
                                        setIsOpen((pre)=>({...pre, isEnabledExe: false}));
                                    }else{
                                        setIsOpen((pre)=>({...pre, isEnabledExe: true}));
                                    }
                                }} icon='app-extension'>{isOpen.isEnabledExe? 'Enabled' : 'Enable app empbed'}</s-button>
                            </s-box>
                            <s-stack direction='inline' justifyContent='space-between' inlineSize='100%'>
                                <s-button variant='secondary' onClick={()=>{setIsOpen((pre)=>({...pre,isOpen2:true, isOpen1: false, isOpen3: false}))}}>Back</s-button>
                                {isOpen.isEnabledExe? 
                                    <s-stack direction='inline' alignItems='center' gap='base'>
                                        <s-box>
                                            <s-button variant='primary' onClick={()=>{setIsOpen((pre)=>({...pre,isOpen3:false, isOpen4: true}))}}>Continue</s-button>
                                        </s-box>
                                    </s-stack>
                                :
                                    <s-stack direction='inline' alignItems='center' gap='base'>
                                        <s-box>
                                            <s-link onClick={()=>{setIsOpen((pre)=>({...pre,isOpen3:false, isOpen4: true}))}}>Skip</s-link>
                                        </s-box>
                                        <s-box>
                                            <s-button variant='primary' disabled>Continue</s-button>
                                        </s-box>
                                    </s-stack>
                                }
                            </s-stack>
                        </s-stack>
                    )}
                </>
            )}
        </s-page>
    );
}