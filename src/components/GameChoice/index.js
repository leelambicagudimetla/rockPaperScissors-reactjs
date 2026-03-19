import {LiItem, ButtonItem, ImgItem} from './styledcomponents'

const GameChoice = props => {
  const {item, selectUserInput} = props
  const {id, imageUrl} = item

  const onSelectInput = () => {
    selectUserInput(id)
  }

  return (
    <LiItem onClick={onSelectInput}>
      <ButtonItem type="button" data-testid={`${id.toLowerCase()}Button`}>
        <ImgItem src={imageUrl} alt={id} />
      </ButtonItem>
    </LiItem>
  )
}
export default GameChoice
