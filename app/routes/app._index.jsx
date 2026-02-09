import {Text} from '@shopify/polaris'
import { useState } from 'react';
import ProgressBar  from './components/Essentials/ProgressBar.jsx';
export default function Index(){
  return(
    <s-page heading="Dashboard ~ ToastiBar">
      <s-stack direction="inline" justifyContent="space-between" gap="base" alignItems="center" paddingBlock="small">
        <Text as='h2'>Dahsboard</Text>
        <s-button variant='primary' icon='notification' onClick={()=>{

        }}>Create a new notification</s-button>
      </s-stack>
      <s-section>
        <s-stack direction='inline' justifyContent='space-between'>
          <s-heading>Impressions this month</s-heading>
          <s-text color='subdued'>Monthly limit: 1,000</s-text>
          <s-stack inlineSize='100%' paddingBlock='small'>
            <ProgressBar progress="10"/>
          </s-stack>
          <s-stack direction='inline' gap='base' justifyContent='space-between' inlineSize='100%'>
            <s-text color='subdued'>100 Used</s-text>
            <s-text color='subdued'>900 Remainging</s-text>
          </s-stack>
        </s-stack>
      </s-section>

      <s-section>
        <s-stack direction='inline' justifyContent='space-between'>
          <s-stack inlineSize='100%' paddingBlockEnd='small'>
            <s-heading>Statistics</s-heading>
          </s-stack>
          <s-box inlineSize='18.5%' border='base' padding='base' borderRadius='base'>
            <s-heading>Total</s-heading>
            <s-stack paddingBlockStart='small'></s-stack>
            <s-text>15 Clicks</s-text>
          </s-box>
          <s-box inlineSize='18.5%' border='base' padding='base' borderRadius='base'>
            <s-heading>Today</s-heading>
            <s-stack paddingBlockStart='small'></s-stack>
            <s-text>0 Clicks</s-text>
          </s-box>
          <s-box inlineSize='18.5%' border='base' padding='base' borderRadius='base'>
            <s-heading>Yesterday</s-heading>
            <s-stack paddingBlockStart='small'></s-stack>
            <s-text>0 Clicks</s-text>
          </s-box>
          <s-box inlineSize='18.5%' border='base' padding='base' borderRadius='base'>
            <s-heading>Last 7 days</s-heading>
            <s-stack paddingBlockStart='small'></s-stack>
            <s-text>0 Clicks</s-text>
          </s-box>
          <s-box inlineSize='18.5%' border='base' padding='base' borderRadius='base'>
            <s-heading>Last 30 days</s-heading>
            <s-stack paddingBlockStart='small'></s-stack>
            <s-text>0 Clicks</s-text>
          </s-box>
        </s-stack>
      </s-section>
    </s-page>
  );
}