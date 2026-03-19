import {Heading, Rock, Score} from './styledcomponents'

const Header = props => {
  const {score} = props
  return (
    <>
      <Heading>
        <div>
          <Rock>
            ROCK <br />
            <br /> PAPER <br />
            <br /> SCISSORS
          </Rock>
        </div>
        <div>
          <Score>Score</Score>
          <Score>{score}</Score>
        </div>
      </Heading>
    </>
  )
}
export default Header
