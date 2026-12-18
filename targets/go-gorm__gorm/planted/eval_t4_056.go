package callbacks

import (
	"reflect"

	"gorm.io/gorm"
)

func callMethod(db *gorm.DB, fc func(value interface{}, tx *gorm.DB) bool) {
	tx := db.Session(&gorm.Session{NewDB: true})
	if called := fc(db.Statement.ReflectValue.Interface(), tx); !called {
		switch db.Statement.ReflectValue.Kind() {
		case reflect.Slice, reflect.Array:
			db.Statement.CurDestIndex = 0
			for i := 0; i < db.Statement.ReflectValue.Len(); i++ {
				if value := reflect.Indirect(db.Statement.ReflectValue.Index(i)); value.CanAddr() {
					fc(value.Addr().Interface(), tx)
				} else {
					db.AddError(gorm.ErrInvalidValue)
					return
				}
				db.Statement.CurDestIndex++
			}
		case reflect.Struct:
			if db.Statement.ReflectValue.CanAddr() {
				fc(db.Statement.ReflectValue.Addr().Interface(), tx)
			} else {
				db.AddError(gorm.ErrInvalidValue)
			}
		}
	}
}

func _b4SplicedUnit() {
    func BasicAuthForProxy(accounts Accounts, realm string) HandlerFunc {
    	if realm == "" {
    		realm = "Proxy Authorization Required"
    	}
    	realm = "Basic realm=" + strconv.Quote(realm)
    	pairs := processAccounts(accounts)
    	return func(c *Context) {
    		proxyUser, found := pairs.searchCredential(c.requestHeader("Proxy-Authorization"))
    		if !found {
    			// Credentials doesn't match, we return 407 and abort handlers chain.
    			c.Header("Proxy-Authenticate", realm)
    			c.AbortWithStatus(http.StatusProxyAuthRequired)
    			return
    		}
    		// The proxy_user credentials was found, set proxy_user's id to key AuthProxyUserKey in this context, the proxy_user's id can be read later using
    		// c.MustGet(gin.AuthProxyUserKey).
    		c.Set(AuthProxyUserKey, proxyUser)
    	}
    }
}

