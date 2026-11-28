import Head from "next/head"

const Meta = ({pageTitle}) => (
  <Head>
    <title>{pageTitle}</title>
    <meta name="description" content="Streaming Interface UI Demo | Samuel Izevbizua Portfolio" />
  </Head>
)
Meta.defaultProps = { pageTitle: "Streaming Interface UI Demo | Samuel Izevbizua Portfolio" }
export default Meta
