Cusomtization is now decoupled, you cannot change the SAP code naymore like you could in the past.
So you run side by side extensibility
You have S/4HANA - thich is the SAP cod you can't access with the HANA database
And you have your own HANA database running on BTP to which you can write custom code
You app talks to S/4HANA by API

No-code - needs zero programming
Low-code -> is mostly visual, but you can add small code snippets (citizen developer)
Pro-code -> professional developers

BTP = Bussiness Technology Platform

https://cap.cloud.sap/docs/
https://github.com/capire

OData = Open Data Protocol
OData = an OASIS standard that defines the best practice for building and consuming RESTful APIs

Yaml is just Json but for human readability and other extra stuff

!!! CUM SA OBTII CODUL DIN TUTORIALE
Deci trebuie la sectiunea de perform the exercise, dai click pe link
Seectiunea out of maintanance -> este un alt link acolo
https://discovery-center.cloud.sap/missiondetail/4327/4608/
te duce pe o misiune, dai login, si mergi la project board

```
command pallete search for
Fiori: Open Application Generator
Fiori: Open Application Info
```

!!!!!
Daca la Status unde ai criticality set, nu ai culor, culorile apar doar pentru aceste valori

| criticality | Meaning     | Color / icon         |
| ----------- | ----------- | -------------------- |
| 0           | Neutral     | grey, no icon        |
| 1           | Negative    | red, error icon      |
| 2           | Critical    | orange, warning icon |
| 3           | Positive    | green, check icon    |
| 5           | Information | blue, info icon      |

```
#icon url
sap-icon://alert
```

In fiori generator
list report -a table withh the data, filter, search bar, show selected columns
object page - once you click a row, show the details of that object according to the settings

```
#Kill process in BAS, Bussiness Application Studio
lsof -i :4004
kill <PID> # use -9 to force it
```

Event Handlers: Before, On, After
- before: validate the input, reject the request
- on: change how the result is produced (call an external API)
- after: use SAP on default logc, like read normally from the DB, then adjust the returned data

Don't try to catch all errors, only if necessary. You need to mkae sure you can handle it the same way each time, but you don't have 100% certainty that the shared resource is not affected by the unexpected error.

You can catch the error, to provided more detailed information , but you should still throw it afterwards

to see the launch page go at `localhost:4000/launchpage.html#Shell-home`
Or in the top left corner select hhome, you will see your cards

!!!!Important
Poti avea mai multi event handlers pe acelasi event phase
Negative criticality is 1


Platform users are the developers, the ones who are creating the platform
Bussiness users are the ones using the platform

XSUAA - extended services user account and authorization
XSUAA is only for thhe authorization part, the IDP is the one for the authentication

Scopes - are the actual permissions
Roles -> have multiple scopes, seom guy at a company can be a developer on a repo, and maintainer on the other, each coming with a set of scopes
Collection of roles -> programmer, scrum master, something like that. It has multiple roles

The application security descriptor is `xs-security.json`


This is adding a role to a Service, so that the admin role can aceess it
```
annotate AdminService with @(require: 'admin');
```

The auth pop up doesn't show up for me, only if i curl with huser it works, i get 401 if i try without an user
```
curl -i -u alice: 'http://localhost:4004/odata/v4/processor/$metadata'
```

One awy to around the popup login not showing, addd this to `srv` folder
called `dev-auth.js`
```
const cds = require('@sap/cds')

module.exports = (req, res, next) => {
  req.user = new cds.User({ id: 'alice', roles: ['support'] })
  next()
}
```
then go in `package.json`
```
"[development]": {
  "auth": { "impl": "srv/dev-auth.js" }
}
```

Extensibility in CAP
- data model, in schema.cds you can do custom entities, all kind of stuff
- behavioural -> change what happens after a create or post request
- UI extensibility -> extend FIORI
- Service extensibility -> you can create custom OData services
- localization -> for translataion


Connectivity in CAP
- database -> supports multiple
- service - > can interact with external APIs
- event-based -> your application can emit and listen for events, deci ma gandesc poate si la un scan pe db maybe ? sau other stuff
- messaging queues
- SAP integration
- oauth integration


Vezi ca sintaxele de composition of many sau association of
este strict metadata only!!!
Se calculeaza on the spot

- The req, next params on the `on` method
- whtn you do an `on` handler method, you basically have 2 handelrs for the events, 1. yours, your method. 2. CAP's default
  - cap's defaul;t method is `next`

- await is used in order to wait for the method to finish, database calls are async, so normally code is not waiting for it to finish by default
-

```
  # upsert means insert if it doesn't exist, or update if it does exist
  await UPSERT.into(Customers).entries(customer);
```


```
# trebuia comentat altfel incearca sa il defineasca de 2 ori, so do not make this mistake
const customer = await this.S4bupa.run(SELECT.one(BusinessPartner, bp => {
    bp('*'),
    bp.addresses(address => {
        // address('email', 'phoneNumber'),
        address.email(emails => {
            emails('email')
        }),
        address.phoneNumber(phoneNumber => {
            phoneNumber('phone')
        })
    })
}).where({ ID: newCustomerId }));
```

MTA = multi target application, este pur si simplu sa ai izolata partea de frontend, backend si database, sa fie aplicatii diferite intre ele. De aici vine si separarea folderelor de `srv` backend services, `app` pentru frontend si `db` pentru database

Cloud Foundry is like Heroku or Azure App Service: push code and it runs. Kyma is like AWS EKS or Google GKE: a managed Kubernetes cluster where you own the workloads.

La partea de deploy trebuia rulat si partea de autentificare
Eroarea era asta "Authentication kind "jwt" configured, but no XSUAA instance bound to application."
```
cds add xsuaa
```



In order to see in the build work zone the html app in the list you need to add the content module to the mta.yaml. To do this use
```
cds add html5-repo
cds add workzonne
```

Other commands
To build the app
```
mbt build
```

To upload the services to the cloud foundry
```
cds up
```

Cleaning in order to redeploy
```
cf mtas                                   # shows your MTA ID
cf undeploy <mta-id> --delete-services --delete-service-keys
```

Make sure that sap.cloud.service has the same name both in `mta.yaml` and also in `app/incidents/webapp/manifest.json`


In order to check status of the apps

```
cf apps

# to turn them back on
cf start incident-management
```

HOw to debug errors

```
cf logs incident-management-srv --recent > srv.log
```

To confirm hana has been added

```
cds env get requires.db --profile production
```


Explaining the services

incident-management -> is the gateway with login capabilities
incident-management-srv -> the backend

Of course the names are conventional, and are taken from the mta.yaml file

## Gotchas (things the tutorial didn't mention)

### SAP Build Work Zone subscription needs IAS trust

- Error: "You haven't configured your subaccount (for business users) to trust a tenant of SAP Cloud Identity Services using OpenID Connect"
- The default identity provider (SAP ID Service, `accounts.sap.com`) is not enough, you need your own SAP Cloud Identity Services (IAS) tenant
- Steps: subscribe to Cloud Identity Services -> activate the tenant from the email -> Security -> Trust Configuration -> Establish Trust (OIDC, for business users)
- If the subscription failed before the trust existed, delete the failed subscription and subscribe again, a retry can keep the old state
- After the trust is set up, assign role collections (e.g. `Launchpad_Admin`) to the user with the IAS tenant as origin

### App not visible / 404 in Work Zone

- `sap.cloud.service` must be exactly the same in `manifest.json` and in the destinations of `mta.yaml`
- `cds add html5-repo` generates it as `<project>.service` (e.g. `incidentmanagement.service`), so copy it from `mta.yaml` into the manifest, not from the tutorial
- Old destinations are not deleted on redeploy -> two business solutions for the same app in cockpit -> HTML5 Applications. Delete the old destination or `cf undeploy` and redeploy
- Work Zone uses its own managed approuter, it finds the app through the destination content module (`com.sap.application.content`), not through the standalone approuter from `cds add approuter`
- After every deploy: Channel Manager -> HTML5 Apps -> Refresh

### Internal Server Error (500)

- In production CAP hides the error details from the client, the response is only `{"error":{"message":"Internal Server Error","code":"500"}}`
- Fiori Elements sends requests inside `$batch`, the batch itself returns 200, the real status is inside the response body
- The real error is only in the server logs:

```
cf logs incident-management-srv --recent | grep -iE '"level":"error"|error' -A 5
```

- `NO_DATABASE_CONNECTION` -> no database configured for the production profile

### Connecting HANA

```
cds add hana
npm install
cds up
```

- `cds add hana` adds `@cap-js/hana` to dependencies, the `hdi-shared` resource and the `db-deployer` module to `mta.yaml`
- `package.json` does not get `"db": { "kind": "hana" }` anymore, CAP picks the database from the installed adapter and the profile: `@cap-js/sqlite` (devDependency) locally, `@cap-js/hana` in production
- Credentials are never added by hand, they come from the service binding through `VCAP_SERVICES`
- A HANA Cloud instance created in "Other Environments" needs an Instance Mapping to the CF org (HANA Cloud Central -> Manage Configuration -> Instance Mapping, org GUID from `cf org <org> --guid`)
- Verify with `cf services | grep hdi-shared` and look for `connect to db > hana` in the srv logs

### Trial account

- HANA Cloud and the CF apps are stopped every night
- Start HANA first (HANA Cloud Central), then `cf start incident-management-srv`, otherwise the srv crashes at startup
- `incident-management-db-deployer` runs once at deploy, creates the tables and loads the CSV data, then exits. Stopped / crashed status is normal, do not start it
- Deployment logs, even after the container is gone: `cf dmol --mta incident-management --last 1`

### Other errors

- `npm ci` fails with "Missing: ... from lock file" during `mbt build` -> run `npm install` so `package-lock.json` matches `package.json`
- Business Application Studio uses a bash terminal, so use `grep` not `Select-String`
