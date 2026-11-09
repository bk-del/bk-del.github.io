import { links } from '../data/portfolio'
import { ExternalLink, Eyebrow } from '../components/Primitives'

export function Research() {
  return <section className="compact-research section-shell" aria-labelledby="research-heading">
    <Eyebrow>Additional work · Research project · Since Sep 2025</Eyebrow>
    <div className="research-row"><div><h2 id="research-heading">LLM-based feature engineering</h2><p>I extended an existing research framework to investigate LLM-generated features for time-series classification. My work includes experiment tracking, candidate-feature review, and feature-selection experiments with XGBoost.</p><p className="compact-tech">Python · LLM APIs · XGBoost · Weights & Biases</p></div><ExternalLink href={links.featureEngineering}>Research repository</ExternalLink></div>
  </section>
}
