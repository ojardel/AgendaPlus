import styled from "styled-components"

const Input = styled.input`
    border:1px solid #000;
    background: #FFF;
    border-radius: 5px;
    width: ${(props) => props.$largo ? '600px' : '500px'};
    height: 30px;
    color: #000;
    font-size: 1em;
    outline: none;
    
    &::placeholder {
        color: #000;
        font-size: 0.75em;
    }
`

export default Input