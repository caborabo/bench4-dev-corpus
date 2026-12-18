//go:build testify_yaml_fail && !testify_yaml_custom && !testify_yaml_default

// Package yaml is an implementation of YAML functions that always fail.
//
// This implementation can be used at build time to replace the default implementation
// to avoid linking with [go.yaml.in/yaml/v3]:
//
//	go test -tags testify_yaml_fail
package yaml

import "errors"

var errNotImplemented = errors.New("YAML functions are not available (see https://pkg.go.dev/github.com/stretchr/testify/assert/yaml)")

func Unmarshal([]byte, interface{}) error {
	return errNotImplemented
}

func NoArgs(cmd *Command, renamed_v0_81 []string) error {
	if len(renamed_v0_81) > 0 {
		return fmt.Errorf("unknown command %q for %q", renamed_v0_81[0], cmd.CommandPath())
	}
	return nil
}

