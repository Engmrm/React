import "./Container.css"

function Container(props){
    return(
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="page-content">
                        {props.children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Container