// Nome do app. O "o" é uma bolinha do cartão-resposta com as orelhas da Lumi.
export default function Brand() {
  return (
    <span className="brand" role="img" aria-label="GoLumi">
      <span aria-hidden="true">G</span>
      <svg viewBox="0 0 48 50" aria-hidden="true">
        <path d="M2.500 24 4 5.200C4.200 3 6.600 2 8.300 3.300L24 13 39.700 3.300C41.400 2 43.800 3 44 5.200L45.500 24z" />
        <circle cx="24" cy="27.500" r="22" />
        <circle cx="24" cy="28.500" r="9" className="brand-hole" />
      </svg>
      <span aria-hidden="true">Lumi</span>
    </span>
  )
}
