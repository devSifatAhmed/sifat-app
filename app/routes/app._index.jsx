import {Text} from '@shopify/polaris'
import { useState } from 'react';
import ProgressBar  from './components/Essentials/ProgressBar.jsx';
export default function Index(){
  // const 
  return(
    <s-page heading="Dashboard ~ ToastiBar">
      <s-stack direction="inline" justifyContent="space-between" gap="base" alignItems="center" paddingBlock="small">
        <Text as='h2'>Dahsboard</Text>
        <s-button variant='primary' icon='notification' onClick={()=>{

        }}>Create a new notification</s-button>
      </s-stack>
      <s-section>
        <s-stack direction='inline' justifyContent='space-between'>
          <s-text><strong>Impressions this month</strong></s-text>
          <s-text color='subdued'>Monthly limit: 1,000</s-text>
          <s-stack inlineSize='100%'>
            <ProgressBar/>
          </s-stack>
        </s-stack>
      </s-section>
    </s-page>
  );
}