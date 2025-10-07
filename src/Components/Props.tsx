type PropsType = {
    name: string;
}

const Props = ({name}: PropsType) => {

  return (
    <div>
        <h1>{name}</h1>

    </div>
  )
}

export default Props
