import Card from './components/Pricing/Card'
export default function Pricing() {
  return (
    <s-page heading="Test Page" inlineSize='large'>
      <s-stack direction="inline" paddingBlockStart="base" gap="large-200" justifyContent="center">
        <Card/>
        <Card/>
        <Card/>
        <Card/>
      </s-stack>
    </s-page>
  );
}