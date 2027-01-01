import{n,t}from"./index-BrUtgh3J.js";var e=class extends t{constructor(n,t){super(n,t,{pageTitle:`Error`,pageId:`error-page`}),this.error={code:`404`,message:`Page Not Found`,details:`The page you are looking for does not exist.`};let e=t.getRouteContext();if(e.failed()){let n=e.failure();n&&(this.error={code:n.code||`404`,message:n.message||`Page Not Found`,details:n.details||`The page you are looking for does not exist.`})}}setParams(n){this.error={...this.error,...n}}async onInit(){try{document.readyState===`loading`&&await new Promise(n=>{document.addEventListener(`DOMContentLoaded`,n)}),document.title=`${this.error.code} - ${this.error.message} - Opinion`,await this.loadMainContent(),await new Promise(n=>setTimeout(n,0))}catch(n){throw this.logger.error(`❌ ErrorPage - Initialization failed:`,n),n}}async loadMainContent(){let t=this.mainContent.getElement();t&&(t.innerHTML=`
      <div class="error-page">
        <div class="error-container">
          <h1 class="error-code">${this.error.code}</h1>
          <h2 class="error-message">${this.error.message}</h2>
          <p class="error-details">${this.error.details}</p>
          <div class="error-actions">
            <a href="${n(`/`)}" class="button-primary">Go to Homepage</a>
            <button onclick="window.history.back()" class="button-secondary">Go Back</button>
          </div>
        </div>
      </div>
    `)}setupEventListeners(){this.setupEventDelegation();let n=this.mainContent.getElement();n&&this.addEventListener(n,`click`,n=>{n.target.matches(`.button-secondary`)&&(n.preventDefault(),window.history.back())})}onDestroy(){}};export{e as default};
//# sourceMappingURL=ErrorPage-DVbFFjm6.js.map