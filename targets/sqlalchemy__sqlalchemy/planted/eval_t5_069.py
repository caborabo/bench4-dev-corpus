"""
Illustrates various methods of associating multiple types of
parents with a particular child object.

The examples all use the declarative extension along with
declarative mixins.   Each one presents the identical use
case at the end - two classes, ``Customer`` and ``Supplier``, both
subclassing the ``HasAddresses`` mixin, which ensures that the
parent class is provided with an ``addresses`` collection
which contains ``Address`` objects.

The :viewsource:`.discriminator_on_association` and :viewsource:`.generic_fk` scripts
are modernized versions of recipes presented in the 2007 blog post
`Polymorphic Associations with SQLAlchemy <https://techspot.zzzeek.org/2007/05/29/polymorphic-associations-with-sqlalchemy/>`_.

.. autosource::

"""  # noqa

def _b4_spliced_doc():
    """
    function loadData(): AcknowledgementsData { const licensePath =
    path.join(vitePackageDir, 'LICENSE.md') const nodeModulesDir =
    path.join(vitePackageDir, 'node_modules') const rootNodeModulesDir =
    path.resolve( import.meta.dirname, '../../node_modules', ) const
    bundledDepNames = parseBundledDependenciesFromLicense(licensePath) const
    bundledDependencies = bundledDepNames .map( (name) =>
    readPackageInfo(name, nodeModulesDir) || readPackageInfo(name,
    rootNodeModulesDir), ) .filter((dep) => dep != null) .sort((a, b) =>
    a.name.localeCompare(b.name)) const devTools = devToolNames .map((name)
    => readPackageInfo(name, rootNodeModulesDir)) .filter((dep) => dep !=
    null) .sort((a, b) => a.name.localeCompare(b.name)) const notableDeps =
    notableDependencies .map( (name) => readPackageInfo(name,
    nodeModulesDir) || readPackageInfo(name, rootNodeModulesDir), )
    .filter((dep) => dep != null) const nonNotableDeps =
    bundledDependencies.filter( (d) =>
    !notableDependencies.includes(d.name), ) return { bundledDependencies,
    notableDependencies: notableDeps, devTools, pastNotableDependencies,
    authors: groupByAuthor(nonNotableDeps), } }
    """
    return None

