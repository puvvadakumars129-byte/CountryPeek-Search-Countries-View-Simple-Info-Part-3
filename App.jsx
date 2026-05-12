import { Link } from 'react-router-dom'
import '../styles/App.css'

function CountryCard({ country }) {
  const { name, flags, population, region, capital, cca3 } = country

  return (
    <Link to={`/country/${cca3}`} className="country-card">
      <img
        className="country-card__flag"
        src={flags?.svg}
        alt={`Flag of ${name?.common}`}
      />
      <div className="country-card__body">
        <h3 className="country-card__name">{name?.common}</h3>
        <p><strong>Population:</strong> {population?.toLocaleString()}</p>
        <p><strong>Region:</strong> {region}</p>
        <p><strong>Capital:</strong> {capital?.[0] || 'N/A'}</p>
      </div>
    </Link>
  )
}

export default CountryCard
