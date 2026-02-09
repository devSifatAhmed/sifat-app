import './components/Style/toast.css'
export default function Toast(){
    return(
        <s-page heading="Toast">
            <s-stack paddingBlockStart="base" direction="inline" gap="base">
                <button data-button-type="tab" className='active'>
                    Tab 1
                </button>
                <button data-button-type="tab">
                    Tab 2
                </button>
                <button data-button-type="tab">
                    Tab 3
                </button>
                <button data-button-type="tab">
                    Tab 4
                </button>
                <button data-button-type="tab">
                    Tab 5
                </button>
            </s-stack>
            <s-stack direction='inline' justifyContent='space-between' paddingBlockStart='base'>
                <s-box inlineSize='49%' padding='large' background='subdued' borderRadius='base'>
                    <s-color-field defaultValue='#000' label='Backround'></s-color-field>
                </s-box>
                <s-box inlineSize='49%' padding='large' background='subdued' borderRadius='base'>
                    
                </s-box>
            </s-stack>
        </s-page>
    );
}