import React from "react";

function About() {
  return (
    <main className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-4 mb-4 mb-md-0 text-center">
          <img
            src="/gustav_keller_is_a_real_person.jpg"
            className="img-fluid rounded shadow-lg profile-img"
            alt="Gustav Keller"
          />
        </div>

        <div className="col-md-8">
          <h1 className="display-5 fw-bold mb-3">Vem är jag?</h1>
          <p className="lead">
            Jag är en tekniskt nyfiken person som drivs av att skapa robusta och kreativa lösningar. 
            Min resa inom teknikens värld sträcker sig från grafisk design till avancerad mjukvaruutveckling och AI. 
            Jag tror på att kombinera teknisk spetskompetens med en stark förståelse för kommunikation och mänskliga behov.
          </p>
        </div>
      </div>

      <hr className="my-5 border-secondary" />

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card h-100 skill-card border-0 p-3 bg-light">
            <div className="card-body">
              <h3 className="h4 text-primary mb-3">
                <i className="fas fa-brain me-2"></i> Min filosofi
              </h3>
              <p>
                Jag är en utpräglad vinnarskalle som alltid ställer höga krav på mig själv, oavsett om det gäller att optimera kod eller att prestera på gymmet. Samtidigt har mina erfarenheter från arbete inom rättspsykiatrin lärt mig vikten av kommunikation, empati och att möta människor utan förutfattade meningar.
              </p>

              <p className="fw-bold mb-2">Jag trivs som bäst när jag får:</p>
              <ul className="list-unstyled">
                <li><i className="fas fa-check text-success me-2"></i> Sätta mig in i komplexa, nya tekniska sammanhang.</li>
                <li><i className="fas fa-check text-success me-2"></i> Arbeta i miljöer där teknik gör verklig nytta.</li>
                <li><i className="fas fa-check text-success me-2"></i> Utmana mig själv inom ledarskap och kommunikation.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card h-100 skill-card border-0 p-3 bg-light">
            <div className="card-body">
              <h3 className="h4 text-primary mb-3">
                <i className="fas fa-dumbbell me-2"></i> Utanför koden
              </h3>
              <p>
                När jag inte sitter framför skärmen hittar du mig förmodligen på gymmet, med en bok i handen eller i en engelsk konversation med vänner online. Jag är övertygad om att god hälsa och ständig personlig utveckling är nyckeln till att prestera på topp i yrkeslivet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;
