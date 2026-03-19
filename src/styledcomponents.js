import styled from 'styled-components'

export const RockPaperScissors = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-self: center;
  padding: 50px;
  background-color: #223a5f;
  font-family: 'Robot';
  color: #ffffff;
`

export const Rules = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: ${props => (props.youOpp ? 'center' : 'flex-end')};
  color: ${props => (props.youOpp ? '#ffffff' : '#000000')};
  //   background-color: #ffffff;
  font-family: 'Roboto';
`
export const RulesButton = styled.div`
  display: flex;
  flex-direction: column;
  margin: 10px;
  padding: 5px;
  background-color: #ffffff;
  font-family: 'Roboto';
  max-height: 400px;
`
export const RulesImage = styled.img`
  max-height: ${props => (props.outImg ? '150px' : '400px')};
  width: ${props => (props.outImg ? '150px' : '400px')};
`
export const UnList = styled.ul`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  list-style-type: none;
  max-width: 70%;
`
