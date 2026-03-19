import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import {
  RockPaperScissors,
  Rules,
  RulesButton,
  RulesImage,
  UnList,
} from './styledcomponents'

import Header from './components/Header'
import GameChoice from './components/GameChoice'
import './App.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]
const apiStatus = {
  inprogress: 'INPROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
  draw: 'DRAW',
}
class App extends Component {
  state = {
    apiInput: apiStatus.inprogress,
    score: 0,
    userInput: '',
    opponentInput: '',
  }

  selectUserInput = id => {
    this.setState(
      {userInput: id, opponentInput: this.getOpponentInput()},
      this.evaluteOutput,
    )
  }

  playGainButton = () => {
    this.setState({apiInput: apiStatus.inprogress})
  }

  getOpponentInput = () => {
    const game = choicesList.map(choice => choice.id)
    const randomInput = Math.floor(Math.random() * 3)
    return game[randomInput]
  }

  evaluteOutput = () => {
    const {userInput, opponentInput} = this.state
    if (userInput === opponentInput) {
      this.setState({apiInput: apiStatus.draw})
    } else if (userInput === 'PAPER') {
      if (opponentInput === 'ROCK') {
        this.setState(prevState => ({
          apiInput: apiStatus.success,
          score: prevState.score + 1,
        }))
      } else {
        this.setState(prevState => ({
          apiInput: apiStatus.failure,
          score: prevState.score - 1,
        }))
      }
    } else if (userInput === 'SCISSORS') {
      if (opponentInput === 'ROCK') {
        this.setState(prevState => ({
          apiInput: apiStatus.failure,
          score: prevState.score - 1,
        }))
      } else {
        this.setState(prevState => ({
          apiInput: apiStatus.success,
          score: prevState.score + 1,
        }))
      }
    } else if (userInput === 'ROCK') {
      if (opponentInput === 'PAPER') {
        this.setState(prevState => ({
          apiInput: apiStatus.failure,
          score: prevState.score - 1,
        }))
      } else {
        this.setState(prevState => ({
          apiInput: apiStatus.success,
          score: prevState.score + 1,
        }))
      }
    }
  }

  renderInprogress = () => (
    <UnList>
      {choicesList.map(eachList => (
        <GameChoice
          key={eachList.id}
          item={eachList}
          selectUserInput={this.selectUserInput}
        />
      ))}
    </UnList>
  )

  renderSuccessView = () => {
    const {userInput, opponentInput} = this.state
    const imgUser = choicesList.filter(each => each.id === userInput)
    const imgOpp = choicesList.filter(each => each.id === opponentInput)

    return (
      <RockPaperScissors>
        <Rules youOpp>
          <div>
            <h1>You</h1>
            <RulesImage outImg src={imgUser[0].imageUrl} alt="your choice" />
          </div>
          <div>
            <h1>Opponent</h1>
            <RulesImage outImg src={imgOpp[0].imageUrl} alt="opponent choice" />
          </div>
        </Rules>

        <RockPaperScissors>
          <p>YOU WON</p>
          <button type="button" onClick={this.playGainButton}>
            Play Again
          </button>
        </RockPaperScissors>
      </RockPaperScissors>
    )
  }

  renderFailure = () => {
    const {userInput, opponentInput} = this.state
    const imgUser = choicesList.filter(each => each.id === userInput)
    const imgOpp = choicesList.filter(each => each.id === opponentInput)

    return (
      <RockPaperScissors>
        <Rules youOpp>
          <div>
            <h1>You</h1>
            <RulesImage outImg src={imgUser[0].imageUrl} alt="your choice" />
          </div>
          <div>
            <h1>Opponent</h1>
            <RulesImage outImg src={imgOpp[0].imageUrl} alt="opponent choice" />
          </div>
        </Rules>

        <RockPaperScissors>
          <p>YOU LOSE</p>
          <button type="button" onClick={this.playGainButton}>
            Play Again
          </button>
        </RockPaperScissors>
      </RockPaperScissors>
    )
  }

  renderDraw = () => {
    const {userInput, opponentInput} = this.state
    const imgUser = choicesList.filter(each => each.id === userInput)
    const imgOpp = choicesList.filter(each => each.id === opponentInput)

    return (
      <RockPaperScissors>
        <Rules youOpp>
          <div>
            <h1>You</h1>
            <RulesImage outImg src={imgUser[0].imageUrl} alt="your choice" />
          </div>
          <div>
            <h1>Opponent</h1>
            <RulesImage outImg src={imgOpp[0].imageUrl} alt="opponent choice" />
          </div>
        </Rules>

        <RockPaperScissors>
          <p>IT IS DRAW</p>
          <button type="button" onClick={this.playGainButton}>
            Play Again
          </button>
        </RockPaperScissors>
      </RockPaperScissors>
    )
  }

  renderGameChoice = () => {
    const {apiInput} = this.state
    switch (apiInput) {
      case apiStatus.inprogress:
        return this.renderInprogress()
      case apiStatus.success:
        return this.renderSuccessView()
      case apiStatus.failure:
        return this.renderFailure()
      case apiStatus.draw:
        return this.renderDraw()
      default:
        return null
    }
  }

  render() {
    const {score} = this.state
    return (
      <RockPaperScissors>
        <Header score={score} />

        <div>{this.renderGameChoice()}</div>
        <Rules>
          <Popup
            modal
            trigger={
              <button type="button" className="trigger-button">
                Rules
              </button>
            }
          >
            {close => (
              <>
                <RulesButton>
                  <button
                    type="button"
                    className="trigger-button"
                    onClick={() => close()}
                  >
                    <RiCloseLine />
                  </button>
                  <RulesImage
                    src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                    alt="rules"
                  />
                </RulesButton>
              </>
            )}
          </Popup>
        </Rules>
      </RockPaperScissors>
    )
  }
}
export default App
