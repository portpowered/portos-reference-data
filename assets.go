// Package referencedata distributes the same immutable public documentation
// assets as @portpowered/reference-data. It contains no HTTP or authentication logic.
package referencedata

import (
	"embed"
	"io/fs"
)

// The documentation tree only: the device catalog under generated/public/devices is served by the
// website and is neither published nor embedded.
//
//go:embed generated/public/llms.txt generated/public/auth.md generated/public/docs
var embedded embed.FS

// Files returns the public release tree with URL-relative paths.
func Files() fs.FS {
	files, err := fs.Sub(embedded, "generated/public")
	if err != nil {
		panic(err) // A missing compile-time directory is a broken distribution.
	}
	return files
}
